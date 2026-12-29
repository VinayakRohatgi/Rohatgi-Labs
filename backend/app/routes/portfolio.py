from fastapi import APIRouter
from app.models.portfolio import Portfolio

router = APIRouter(prefix="/portfolio", tags=["portfolio"])

PORTFOLIO = {
    "name": "Vinayak Rohatgi",
    "role": "Software Engineer · Applied AI · Full-Stack Development",
    "location": "Melbourne, Australia",
    "summary": (
        "Software engineer with a Master of Applied Artificial Intelligence "
        "and hands-on experience building full-stack and AI applications."
    ),
    "focus_areas": [
        "Applied AI",
        "Full-stack engineering",
        "Computer vision",
        "Cloud deployment",
    ],
    "projects": [
        {
            "slug": "walkbuddy",
            "name": "WalkBuddy",
            "category": "Applied AI · Computer Vision",
            "period": "Aug 2025 – Feb 2026",
            "summary": (
                "AI-assisted navigation platform focused on real-time "
                "environmental understanding for visually impaired users."
            ),
            "stack": ["YOLOv8n", "EasyOCR", "Llama 3.2", "Docker"],
            "status": "Completed project",
        },
        {
            "slug": "student-support-chatbot",
            "name": "AI Student Support Chatbot",
            "category": "LLM · Full Stack",
            "period": "2024",
            "summary": (
                "Cloud-hosted AI chatbot with a retrieval-augmented generation "
                "pipeline for context-grounded responses."
            ),
            "stack": ["Python", "FastAPI", "Firebase", "Docker", "AWS EC2"],
            "status": "Completed project",
        },
        {
            "slug": "sign-language-detection",
            "name": "Real-Time Sign Language Detection",
            "category": "Computer Vision · Research",
            "period": "2022",
            "summary": (
                "Computer vision pipeline developed using TensorFlow and OpenCV; "
                "research presented to an academic and industry panel."
            ),
            "stack": ["TensorFlow", "OpenCV"],
            "status": "Published research",
        },
    ],
}


@router.get("", response_model=Portfolio)
async def get_portfolio():
    return PORTFOLIO
