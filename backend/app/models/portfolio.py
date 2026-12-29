
from pydantic import BaseModel


class Project(BaseModel):
    slug: str
    name: str
    category: str
    period: str
    summary: str
    stack: list[str]
    status: str


class Portfolio(BaseModel):
    name: str
    role: str
    location: str
    summary: str
    focus_areas: list[str]
    projects: list[Project]
