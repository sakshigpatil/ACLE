from datetime import datetime

from pydantic import BaseModel, EmailStr

from app.schemas.profile import ProfileRead


class RoleRead(BaseModel):
    id: int
    name: str
    description: str | None = None

    class Config:
        from_attributes = True


class UserRead(BaseModel):
    id: int
    email: EmailStr
    is_active: bool
    is_verified: bool
    role: RoleRead | None = None
    profile: ProfileRead | None = None
    created_at: datetime

    class Config:
        from_attributes = True


class UserListResponse(BaseModel):
    items: list[UserRead]
    total: int
    page: int
    limit: int


class UserStatusUpdate(BaseModel):
    user_id: int
    is_active: bool

