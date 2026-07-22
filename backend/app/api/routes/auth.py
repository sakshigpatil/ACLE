from fastapi import APIRouter, Depends, status

from app.auth.dependencies import get_current_user
from app.schemas.auth import (
    ForgotPasswordRequest,
    LoginRequest,
    RefreshTokenRequest,
    RegisterRequest,
    ResetPasswordRequest,
    TokenPairResponse,
    UserAuthResponse,
)
from app.schemas.user import UserRead
from app.services.auth_service import AuthService

router = APIRouter()


def get_auth_service() -> AuthService:
    return AuthService()


@router.post("/register", response_model=UserAuthResponse, status_code=status.HTTP_201_CREATED)
def register(payload: RegisterRequest, auth_service: AuthService = Depends(get_auth_service)) -> UserAuthResponse:
    return auth_service.register(payload)


@router.post("/login", response_model=TokenPairResponse)
def login(payload: LoginRequest, auth_service: AuthService = Depends(get_auth_service)) -> TokenPairResponse:
    return auth_service.login(payload)


@router.post("/logout", status_code=status.HTTP_204_NO_CONTENT)
def logout(payload: RefreshTokenRequest, auth_service: AuthService = Depends(get_auth_service)) -> None:
    auth_service.logout(payload.refresh_token)


@router.post("/refresh-token", response_model=TokenPairResponse)
def refresh_token(payload: RefreshTokenRequest, auth_service: AuthService = Depends(get_auth_service)) -> TokenPairResponse:
    return auth_service.refresh_token(payload.refresh_token)


@router.post("/forgot-password")
def forgot_password(payload: ForgotPasswordRequest, auth_service: AuthService = Depends(get_auth_service)) -> dict[str, str]:
    return auth_service.forgot_password(payload)


@router.post("/reset-password")
def reset_password(payload: ResetPasswordRequest, auth_service: AuthService = Depends(get_auth_service)) -> dict[str, str]:
    return auth_service.reset_password(payload)


@router.get("/me", response_model=UserRead)
def me(current_user: UserRead = Depends(get_current_user)) -> UserRead:
    return current_user
