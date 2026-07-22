from fastapi import APIRouter, Depends

from app.auth.dependencies import get_current_user
from app.schemas.profile import ProfileRead, ProfileUpdate
from app.schemas.user import UserRead
from app.services.profile_service import ProfileService

router = APIRouter()


def get_profile_service() -> ProfileService:
    return ProfileService()


@router.get("", response_model=ProfileRead)
def read_profile(
    current_user: UserRead = Depends(get_current_user),
    profile_service: ProfileService = Depends(get_profile_service),
) -> ProfileRead:
    return profile_service.get_profile_for_user(current_user.id)


@router.put("", response_model=ProfileRead)
def update_profile(
    payload: ProfileUpdate,
    current_user: UserRead = Depends(get_current_user),
    profile_service: ProfileService = Depends(get_profile_service),
) -> ProfileRead:
    return profile_service.upsert_profile(current_user.id, payload)
