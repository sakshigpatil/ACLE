from sqlalchemy.orm import Session

from app.models.profile import Profile


class ProfileRepository:
    def __init__(self, db: Session) -> None:
        self.db = db

    def get_by_user_id(self, user_id: int) -> Profile | None:
        return self.db.query(Profile).filter(Profile.user_id == user_id).first()

    def upsert(self, user_id: int, **values) -> Profile:
        profile = self.get_by_user_id(user_id)
        if profile is None:
            profile = Profile(user_id=user_id, **values)
            self.db.add(profile)
        else:
            for key, value in values.items():
                setattr(profile, key, value)
        self.db.commit()
        self.db.refresh(profile)
        return profile
