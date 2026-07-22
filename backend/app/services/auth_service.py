from datetime import datetime, timezone
from hashlib import sha256

from fastapi import HTTPException, status

from app.auth.security import create_access_token, create_refresh_token, create_reset_token, decode_refresh_token, decode_reset_token
from app.database.session import SessionLocal, get_db
from app.database.init_db import seed_roles
from app.repositories.profile_repository import ProfileRepository
from app.repositories.refresh_token_repository import RefreshTokenRepository
from app.repositories.role_repository import RoleRepository
from app.repositories.user_repository import UserRepository
from app.schemas.auth import (
    ForgotPasswordRequest,
    LoginRequest,
    RefreshTokenRequest,
    RegisterRequest,
    ResetPasswordRequest,
    TokenPairResponse,
    UserAuthResponse,
)
from app.schemas.profile import ProfileRead
from app.schemas.user import UserRead
from app.utils.password import get_password_hash, verify_password
from app.utils.settings import settings


class AuthService:
    def _role_for_registration(self, role_name: str, role_repository: RoleRepository):
        allowed = {"student", "instructor"}
        if role_name not in allowed:
            raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Invalid registration role")
        role = role_repository.get_by_name(role_name)
        if role is None:
            raise HTTPException(status_code=status.HTTP_500_INTERNAL_SERVER_ERROR, detail="Role catalog not initialized")
        return role

    def register(self, payload: RegisterRequest) -> UserAuthResponse:
        db = SessionLocal()
        try:
            seed_roles(db)
            user_repository = UserRepository(db)
            role_repository = RoleRepository(db)
            profile_repository = ProfileRepository(db)

            if user_repository.get_by_email(payload.email):
                raise HTTPException(status_code=status.HTTP_409_CONFLICT, detail="Email already registered")

            role = self._role_for_registration(payload.role, role_repository)
            password_hash = get_password_hash(payload.password)
            user = user_repository.create(email=str(payload.email), password_hash=password_hash, role=role, is_verified=False)
            profile = profile_repository.upsert(user.id, full_name=payload.full_name)

            verification_token = None
            verification_token_hash = None
            if settings.app_debug:
                verification_token = create_reset_token(str(user.id))
                verification_token_hash = sha256(verification_token.encode("utf-8")).hexdigest()

            user.verification_token_hash = verification_token_hash
            user.verification_expires_at = datetime.now(timezone.utc) + settings.password_reset_expires_delta
            user_repository.save(user)

            return UserAuthResponse(
                user=UserRead.model_validate(user),
                profile=ProfileRead.model_validate(profile),
                verification_required=True,
                verification_token=verification_token,
            )
        finally:
            db.close()

    def login(self, payload: LoginRequest) -> TokenPairResponse:
        db = SessionLocal()
        try:
            user_repository = UserRepository(db)
            refresh_repository = RefreshTokenRepository(db)
            user = user_repository.get_by_email(payload.email)
            if user is None or not verify_password(payload.password, user.password_hash):
                raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Invalid credentials")
            if not user.is_active:
                raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="User account is deactivated")

            access_token = create_access_token(subject=str(user.id), role=user.role.name, email=user.email)
            refresh_payload = self._create_refresh_token_record(user.id, refresh_repository)
            return TokenPairResponse(access_token=access_token, refresh_token=refresh_payload)
        finally:
            db.close()

    def _create_refresh_token_record(self, user_id: int, refresh_repository: RefreshTokenRepository) -> str:
        refresh_token = create_refresh_token(subject=str(user_id))
        token_hash = sha256(refresh_token.encode("utf-8")).hexdigest()
        payload = decode_refresh_token(refresh_token)
        jti = payload["jti"]
        expires_at = datetime.now(timezone.utc) + settings.refresh_token_expires_delta
        refresh_repository.create(user_id=user_id, token_hash=token_hash, jti=jti, expires_at=expires_at)
        return refresh_token

    def refresh_token(self, refresh_token: str) -> TokenPairResponse:
        db = SessionLocal()
        try:
            refresh_repository = RefreshTokenRepository(db)
            user_repository = UserRepository(db)
            payload = decode_refresh_token(refresh_token)
            token_record = refresh_repository.get_valid_by_jti(payload["jti"])
            if token_record is None:
                raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Refresh token is invalid or expired")

            incoming_hash = sha256(refresh_token.encode("utf-8")).hexdigest()
            if incoming_hash != token_record.token_hash:
                raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Refresh token is invalid or expired")

            user = user_repository.get_by_id(token_record.user_id)
            if user is None or not user.is_active:
                raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="User is unavailable")

            refresh_repository.revoke(token_record)
            new_refresh_token = self._create_refresh_token_record(user.id, refresh_repository)
            access_token = create_access_token(subject=str(user.id), role=user.role.name, email=user.email)
            return TokenPairResponse(access_token=access_token, refresh_token=new_refresh_token)
        finally:
            db.close()

    def logout(self, refresh_token: str) -> None:
        db = SessionLocal()
        try:
            refresh_repository = RefreshTokenRepository(db)
            payload = decode_refresh_token(refresh_token)
            token_record = refresh_repository.get_valid_by_jti(payload["jti"])
            if token_record is not None and sha256(refresh_token.encode("utf-8")).hexdigest() == token_record.token_hash:
                refresh_repository.revoke(token_record)
        finally:
            db.close()

    def forgot_password(self, payload: ForgotPasswordRequest) -> dict[str, str]:
        db = SessionLocal()
        try:
            user_repository = UserRepository(db)
            user = user_repository.get_by_email(payload.email)
            if user is None:
                return {"message": "If the account exists, password reset instructions have been prepared."}

            reset_token = create_reset_token(str(user.id))
            user.password_reset_token_hash = sha256(reset_token.encode("utf-8")).hexdigest()
            user.password_reset_expires_at = datetime.now(timezone.utc) + settings.password_reset_expires_delta
            user_repository.save(user)

            response = {"message": "If the account exists, password reset instructions have been prepared."}
            if settings.app_debug:
                response["reset_token"] = reset_token
            return response
        finally:
            db.close()

    def reset_password(self, payload: ResetPasswordRequest) -> dict[str, str]:
        db = SessionLocal()
        try:
            user_repository = UserRepository(db)
            payload_data = decode_reset_token(payload.token)
            user_id = int(payload_data["sub"])
            user = user_repository.get_by_id(user_id)
            if user is None:
                raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Invalid reset token")

            if user.password_reset_token_hash != sha256(payload.token.encode("utf-8")).hexdigest():
                raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Invalid reset token")

            user.password_hash = get_password_hash(payload.new_password)
            user.password_reset_token_hash = None
            user.password_reset_expires_at = None
            user_repository.save(user)
            return {"message": "Password has been updated successfully."}
        finally:
            db.close()
