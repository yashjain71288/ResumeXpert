from fastapi import APIRouter
from pydantic import BaseModel
from datetime import datetime
import ollama

router = APIRouter()

class CoverData(BaseModel):
    name: str
    email: str
    phone: str
    about: str = ""
    skills: str = ""
    experience: str = ""
    projects: str = ""
    achievements: str = ""
    company: str = ""
    position: str = ""
    manager: str = ""
    date: str = ""
    address: str = ""
    linkedin: str = ""
    github: str = ""
    website: str = ""

def generate_cover_prompt(data: CoverData) -> str:
    today = data.date.strip() if data.date and data.date.strip() else datetime.today().strftime("%B %d, %Y")

    return f"""
You are an expert at writing cover letters.
Don't show [] anywhere
Write a personalized, well-structured, plain-text cover letter using the information below.
Do NOT use square brackets [] anywhere.
Avoid writing fields like [Name], [Company Name], etc.
Just use the values directly — for example, write "Dear Mr. Sharma" instead of "Dear [Hiring Manager]".

The cover letter must:
- Be written professionally with correct formatting
- Start with the applicant's contact info
- Include the current date
- Have the company’s and hiring manager’s details
- Be structured in logical sections: introduction, body, conclusion
- Be unique, polite, and enthusiastic
- Use a confident and formal tone
- Be no longer than one page

Candidate Info:
Name: {data.name}
Email: {data.email}
Phone: {data.phone}
Address: {data.address}
LinkedIn: {data.linkedin}
GitHub: {data.github}
Website: {data.website}

Professional Summary: {data.about}
Skills: {data.skills}
Experience: {data.experience}
Projects: {data.projects}
Achievements: {data.achievements}

Applying To:
Company Name: {data.company}
Position: {data.position}
Hiring Manager: {data.manager}
Date: {today}
""".strip()

@router.post("/generate-cover")
async def generate_cover(data: CoverData):
    prompt = generate_cover_prompt(data)
    response = ollama.chat(model="dolphin3", messages=[{"role": "user", "content": prompt}])
    return {"output": response["message"]["content"]}