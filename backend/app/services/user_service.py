from fastapi import HTTPException, status

from app.database.session import SessionLocal
from app.repositories.user_repository import UserRepository
from app.schemas.user import UserListResponse, UserRead


class UserService:
    def list_users(self, *, search: str | None, role: str | None, is_active: bool | None, page: int, limit: int) -> UserListResponse:
        db = SessionLocal()
        try:
            users, total = UserRepository(db).list_users(
                search=search,
                role=role,
                is_active=is_active,
                offset=(page - 1) * limit,
                limit=limit,
            )
            return UserListResponse(items=[UserRead.model_validate(user) for user in users], total=total, page=page, limit=limit)
        finally:
            db.close()

    def delete_user(self, user_id: int) -> None:
        db = SessionLocal()
        try:
            repo = UserRepository(db)
            user = repo.get_by_id(user_id)
            if user is None:
                raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="User not found")
            repo.delete(user)
        finally:
            db.close()

    def set_user_status(self, user_id: int, is_active: bool) -> UserRead:
        db = SessionLocal()
        try:
            repo = UserRepository(db)
            user = repo.get_by_id(user_id)
            if user is None:
                raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="User not found")
            updated = repo.set_status(user, is_active)
            return UserRead.model_validate(updated)
        finally:
            db.close()
