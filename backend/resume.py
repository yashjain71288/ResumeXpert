from fastapi import APIRouter
from pydantic import BaseModel
import ollama

router = APIRouter()

class ResumeData(BaseModel):
    name: str
    email: str
    phone: str
    education: str = ""
    experience: str = ""
    skills: str = ""
    projects: str = ""
    hobbies: str = ""
    languages: str = ""
    achievements: str = ""
    about: str = ""
    linkedin: str = ""
    github: str = ""
    website: str = ""
    address: str = ""

def add_section(title: str, value: str) -> str:
    return f"\n\n{title}:\n{value.strip()}" if value and value.strip() else ""

def generate_resume_prompt(data: ResumeData) -> str:
    prompt = f"Create a clean, professional plain-text resume. Avoid markdown, asterisks, brackets, or placeholders."
    prompt = f"Add Proffesional paragraphts to the use input and corect any spelling mistakes"
    prompt += f"\n\nFull Name: {data.name}"
    prompt += f"\nEmail: {data.email}"
    prompt += f"\nPhone: {data.phone}"
    prompt += add_section("Address", data.address)
    prompt += add_section("Summary", data.about)
    prompt += add_section("Education", data.education)
    prompt += add_section("Experience", data.experience)
    prompt += add_section("Skills", data.skills)
    prompt += add_section("Projects", data.projects)
    prompt += add_section("Achievements", data.achievements)
    prompt += add_section("Hobbies", data.hobbies)
    prompt += add_section("Languages", data.languages)
    prompt += add_section("LinkedIn", data.linkedin)
    prompt += add_section("GitHub", data.github)
    prompt += add_section("Website", data.website)
    return prompt.strip()

@router.post("/generate-resume")
async def generate_resume(data: ResumeData):
    prompt = generate_resume_prompt(data)
    response = ollama.chat(model="dolphin3", messages=[{"role": "user", "content": prompt}])
    return {"output": response["message"]["content"].strip()}
