from fastapi import APIRouter

from app.api.routes import auth, health, profile, users

api_router = APIRouter()
api_router.include_router(health.router, tags=["Health"])
api_router.include_router(auth.router, prefix="/auth", tags=["Auth"])
api_router.include_router(profile.router, prefix="/profile", tags=["Profile"])
api_router.include_router(users.router, prefix="/users", tags=["Users"])
