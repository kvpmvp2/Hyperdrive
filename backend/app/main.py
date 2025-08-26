import os
from typing import Optional, List
from fastapi import FastAPI, HTTPException, UploadFile, File, Form
from fastapi.middleware.cors import CORSMiddleware
from sqlmodel import SQLModel, Field, Session, create_engine, select
from pydantic import BaseModel, field_validator
from starlette.responses import FileResponse
from starlette.staticfiles import StaticFiles

# ---- Config ----
PORT = int(os.getenv("PORT", "8000"))
DB_URL = os.getenv("DATABASE_URL", "sqlite:///./hyperdrive.db")
ALLOWED_ORIGINS = [o.strip() for o in os.getenv("ALLOWED_ORIGINS", "http://localhost:5173").split(",")]
FILE_STORAGE = os.getenv("FILE_STORAGE", "./uploads")
os.makedirs(FILE_STORAGE, exist_ok=True)

engine = create_engine(DB_URL, connect_args={"check_same_thread": False})

# ---- Models ----
class ProjectBase(SQLModel):
    name: str
    creator: str
    category: str  # Defi, Gaming, Social, Logistics, Infrastructure, Other
    goal_algo: int
    token_pool: Optional[str] = None  # free text for display (e.g., "1,000,000 HYP")
    description: str
    problem: str
    solution: str
    incentives: Optional[str] = None
    contact_email: str
    project_link: Optional[str] = None
    # Backend-only: optional links to ASA/app IDs once created on-chain
    app_id: Optional[int] = None
    asa_id: Optional[int] = None
    raised_algo: int = 0

class Project(ProjectBase, table=True):
    id: Optional[int] = Field(default=None, primary_key=True)
    # optional thumbnail file name
    thumbnail: Optional[str] = None
    # raw pitch deck (markdown) for detail view (optional)
    pitch_markdown: Optional[str] = None

class ProjectCreate(ProjectBase):
    thumbnail: Optional[str] = None
    pitch_markdown: Optional[str] = None

    @field_validator("category")
    @classmethod
    def valid_category(cls, v: str) -> str:
        allowed = {"Defi", "Gaming", "Social", "Logistics", "Infrastructure", "Other"}
        if v not in allowed:
            raise ValueError(f"category must be one of {sorted(list(allowed))}")
        return v

class ProjectUpdate(BaseModel):
    raised_algo: Optional[int] = None
    app_id: Optional[int] = None
    asa_id: Optional[int] = None
    thumbnail: Optional[str] = None
    pitch_markdown: Optional[str] = None

# ---- App ----
app = FastAPI(title="Hyperdrive API", version="0.1.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=ALLOWED_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.on_event("startup")
def on_startup():
    SQLModel.metadata.create_all(engine)

# ---- Routes ----
@app.get("/health")
def health():
    return {"ok": True}

@app.get("/api/projects", response_model=List[Project])
def list_projects():
    with Session(engine) as session:
        projects = session.exec(select(Project).order_by(Project.id.desc())).all()
        return projects

@app.post("/api/projects", response_model=Project)
def create_project(payload: ProjectCreate):
    # Enforce 1000 ALGO minimum funding goal
    if payload.goal_algo < 1000:
        raise HTTPException(status_code=400, detail="Funding goal must be at least 1000 ALGO")
    with Session(engine) as session:
        p = Project.from_orm(payload)
        session.add(p)
        session.commit()
        session.refresh(p)
        return p

@app.get("/api/projects/{project_id}", response_model=Project)
def get_project(project_id: int):
    with Session(engine) as session:
        p = session.get(Project, project_id)
        if not p:
            raise HTTPException(status_code=404, detail="Project not found")
        return p

@app.patch("/api/projects/{project_id}", response_model=Project)
def patch_project(project_id: int, update: ProjectUpdate):
    with Session(engine) as session:
        p = session.get(Project, project_id)
        if not p:
            raise HTTPException(status_code=404, detail="Project not found")
        data = update.model_dump(exclude_unset=True)
        for k, v in data.items():
            setattr(p, k, v)
        session.add(p)
        session.commit()
        session.refresh(p)
        return p

# ---- File uploads (thumbnail / assets) ----
@app.post("/api/upload")
async def upload_file(file: UploadFile = File(...)):
    filename = file.filename
    dest = os.path.join(FILE_STORAGE, filename)
    # ensure unique filename
    base, ext = os.path.splitext(filename)
    i = 1
    while os.path.exists(dest):
        dest = os.path.join(FILE_STORAGE, f"{base}_{i}{ext}")
        i += 1
    with open(dest, "wb") as f:
        f.write(await file.read())
    return {"filename": os.path.basename(dest), "url": f"/uploads/{os.path.basename(dest)}"}

# Serve uploaded files
app.mount("/uploads", StaticFiles(directory=FILE_STORAGE), name="uploads")
