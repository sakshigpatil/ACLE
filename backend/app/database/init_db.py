from sqlalchemy.orm import Session

from app.models.role import Role


def seed_roles(db: Session) -> None:
    roles = ["student", "instructor", "administrator"]
    for role_name in roles:
        exists = db.query(Role).filter(Role.name == role_name).first()
        if exists is None:
            db.add(Role(name=role_name, description=f"{role_name.title()} role"))
    db.commit()
