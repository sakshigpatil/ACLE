from sqlalchemy import String, cast, or_
from sqlalchemy.orm import Session, joinedload

from app.models.role import Role
from app.models.user import User


class UserRepository:
    def __init__(self, db: Session) -> None:
        self.db = db

    def get_by_id(self, user_id: int) -> User | None:
        return self.db.query(User).options(joinedload(User.role), joinedload(User.profile)).filter(User.id == user_id).first()

    def get_by_email(self, email: str) -> User | None:
        return self.db.query(User).options(joinedload(User.role), joinedload(User.profile)).filter(User.email == email.lower()).first()

    def create(self, *, email: str, password_hash: str, role: Role, is_verified: bool = False) -> User:
        user = User(email=email.lower(), password_hash=password_hash, role_id=role.id, is_verified=is_verified)
        self.db.add(user)
        self.db.commit()
        self.db.refresh(user)
        return user

    def list_users(self, *, search: str | None = None, role: str | None = None, is_active: bool | None = None, offset: int = 0, limit: int = 20) -> tuple[list[User], int]:
        query = self.db.query(User).options(joinedload(User.role), joinedload(User.profile))
        if search:
            pattern = f"%{search.strip()}%"
            query = query.join(Role).filter(or_(User.email.ilike(pattern), Role.name.ilike(pattern), cast(User.id, String).ilike(pattern)))
        if role:
            query = query.join(Role).filter(Role.name == role)
        if is_active is not None:
            query = query.filter(User.is_active == is_active)
        total = query.count()
        users = query.order_by(User.created_at.desc()).offset(offset).limit(limit).all()
        return users, total

    def delete(self, user: User) -> None:
        self.db.delete(user)
        self.db.commit()

    def set_status(self, user: User, is_active: bool) -> User:
        user.is_active = is_active
        self.db.commit()
        self.db.refresh(user)
        return user

    def save(self, user: User) -> User:
        self.db.commit()
        self.db.refresh(user)
        return user
