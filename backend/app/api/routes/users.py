from fastapi import APIRouter, Depends, Query, status

from app.auth.dependencies import require_roles
from app.schemas.user import UserListResponse, UserStatusUpdate, UserRead
from app.services.user_service import UserService

router = APIRouter()


def get_user_service() -> UserService:
    return UserService()


@router.get("", response_model=UserListResponse, dependencies=[Depends(require_roles("administrator"))])
def list_users(
    search: str | None = Query(default=None),
    role: str | None = Query(default=None),
    is_active: bool | None = Query(default=None),
    page: int = Query(default=1, ge=1),
    limit: int = Query(default=20, ge=1, le=100),
    user_service: UserService = Depends(get_user_service),
) -> UserListResponse:
    return user_service.list_users(search=search, role=role, is_active=is_active, page=page, limit=limit)


@router.delete("/{user_id}", status_code=status.HTTP_204_NO_CONTENT, dependencies=[Depends(require_roles("administrator"))])
def delete_user(user_id: int, user_service: UserService = Depends(get_user_service)) -> None:
    user_service.delete_user(user_id)


@router.patch("/status", response_model=UserRead, dependencies=[Depends(require_roles("administrator"))])
def update_status(payload: UserStatusUpdate, user_service: UserService = Depends(get_user_service)) -> UserRead:
    return user_service.set_user_status(payload.user_id, payload.is_active)
