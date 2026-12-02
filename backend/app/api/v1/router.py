from fastapi import APIRouter

from app.api.v1.endpoints import chat, conversations, documents, health

router = APIRouter()
for endpoint in (health, documents, chat, conversations):
    router.include_router(endpoint.router)
