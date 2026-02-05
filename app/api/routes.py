from fastapi import APIRouter
from app.demo_data import get_persona

router = APIRouter(prefix="/api")


@router.get("/demo")
def demo(persona: str = "asha"):
    data = get_persona(persona)
    if not data:
        return {
            "error": "Persona not found",
            "available": ["asha", "priya", "riya"]
        }
    return data
