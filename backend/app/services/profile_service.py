from fastapi import HTTPException, status

from app.database.session import SessionLocal
from app.repositories.profile_repository import ProfileRepository
from app.repositories.user_repository import UserRepository
from app.schemas.profile import ProfileRead, ProfileUpdate


class ProfileService:
    def get_profile_for_user(self, user_id: int) -> ProfileRead:
        db = SessionLocal()
        try:
            profile = ProfileRepository(db).get_by_user_id(user_id)
            if profile is None:
                raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Profile not found")
            return ProfileRead.model_validate(profile)
        finally:
            db.close()

    def upsert_profile(self, user_id: int, payload: ProfileUpdate) -> ProfileRead:
        db = SessionLocal()
        try:
            user = UserRepository(db).get_by_id(user_id)
            if user is None:
                raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="User not found")
            profile = ProfileRepository(db).upsert(user_id, **payload.model_dump(exclude_unset=True))
            return ProfileRead.model_validate(profile)
        finally:
            db.close()
