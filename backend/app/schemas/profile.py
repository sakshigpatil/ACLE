from pydantic import BaseModel, Field


class ProfileBase(BaseModel):
    full_name: str | None = Field(default=None, max_length=255)
    headline: str | None = Field(default=None, max_length=255)
    professional_bio: str | None = None
    profile_picture_url: str | None = Field(default=None, max_length=512)
    skills: list[str] | None = None
    social_links: dict[str, str] | None = None
    location: str | None = Field(default=None, max_length=255)


class ProfileUpdate(ProfileBase):
    pass


class ProfileRead(ProfileBase):
    id: int
    user_id: int

    class Config:
        from_attributes = True

