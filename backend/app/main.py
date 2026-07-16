import json
import os
import httpx
from contextlib import asynccontextmanager
from fastapi import FastAPI, HTTPException, Query, Response
from fastapi.middleware.cors import CORSMiddleware
from .catalog import RESOURCES
from .database import connect, decode, init_db
from .schemas import GramMitraRequest, GramMitraResponse, Page, Record, RecordCreate, RecordUpdate

@asynccontextmanager
async def lifespan(_: FastAPI):
    init_db()
    yield

app = FastAPI(title="Atmanirbhar Village API", version="1.0.0", lifespan=lifespan)
allowed_origins = [origin.strip() for origin in os.getenv(
    "CORS_ORIGINS",
    "http://localhost:3000,http://127.0.0.1:3000,https://atmanirbhar-gram-portal.urstrulyheman.chatgpt.site",
).split(",") if origin.strip()]
app.add_middleware(CORSMiddleware, allow_origins=allowed_origins, allow_credentials=True, allow_methods=["*"], allow_headers=["*"])

def valid(resource: str) -> str:
    if resource not in RESOURCES:
        raise HTTPException(404, f"Unknown resource '{resource}'")
    return resource

@app.get("/health")
def health(): return {"status": "ok", "resources": len(RESOURCES)}

@app.get("/api/v1/resources")
def resources(): return {"items": RESOURCES, "count": len(RESOURCES)}

@app.post("/api/v1/gram-mitra/chat", response_model=GramMitraResponse)
async def gram_mitra_chat(body: GramMitraRequest):
    api_key = os.getenv("OPENAI_API_KEY")
    if not api_key:
        raise HTTPException(503, "Gram Mitra AI is not configured")
    model = os.getenv("OPENAI_MODEL", "gpt-5-mini")
    language = {"hi": "Hindi", "en": "English", "bho": "Bhojpuri"}[body.language]
    conversation = "\n".join(f"{item.role}: {item.content}" for item in body.history[-12:])
    prompt = f"{conversation}\nuser: {body.message}" if conversation else body.message
    instructions = (
        f"You are Gram Mitra, a careful digital assistant for Indian village residents. Reply in {language} "
        "using simple, respectful language. Help with government schemes, farming, jobs, education, health, "
        "complaints and Panchayat services. Give practical next steps. Never invent eligibility, prices, dates "
        "or official status. State when current official verification is needed. For emergencies advise calling "
        "the appropriate local emergency service. Do not diagnose illness or request unnecessary personal data."
    )
    try:
        async with httpx.AsyncClient(timeout=30) as client:
            response = await client.post(
                "https://api.openai.com/v1/responses",
                headers={"Authorization": f"Bearer {api_key}"},
                json={"model": model, "instructions": instructions, "input": prompt, "max_output_tokens": 500},
            )
        if response.status_code >= 400:
            raise HTTPException(502, "AI service is temporarily unavailable")
        result = response.json()
        answer = result.get("output_text")
        if not answer:
            answer = "".join(
                part.get("text", "") for item in result.get("output", [])
                for part in item.get("content", []) if part.get("type") == "output_text"
            )
        if not answer:
            raise HTTPException(502, "AI service returned an empty response")
        return {"answer": answer, "model": model}
    except httpx.RequestError as exc:
        raise HTTPException(502, "Unable to reach AI service") from exc

@app.post("/api/v1/{resource}", response_model=Record, status_code=201)
def create(resource: str, body: RecordCreate):
    valid(resource)
    with connect() as db:
        cur = db.execute("INSERT INTO records(resource,name,status,village,ward,data) VALUES(?,?,?,?,?,?)", (resource, body.name, body.status, body.village, body.ward, json.dumps(body.data, ensure_ascii=False)))
        row = db.execute("SELECT * FROM records WHERE id=?", (cur.lastrowid,)).fetchone()
    return decode(row)

@app.get("/api/v1/{resource}", response_model=Page)
def list_records(resource: str, status: str | None = None, village: str | None = None, ward: str | None = None, q: str | None = None, limit: int = Query(50, ge=1, le=200), offset: int = Query(0, ge=0)):
    valid(resource); where=["resource=?"]; args:list[object]=[resource]
    for column, value in (("status",status),("village",village),("ward",ward)):
        if value is not None: where.append(f"{column}=?"); args.append(value)
    if q: where.append("name LIKE ?"); args.append(f"%{q}%")
    clause=" AND ".join(where)
    with connect() as db:
        total=db.execute(f"SELECT COUNT(*) FROM records WHERE {clause}", args).fetchone()[0]
        rows=db.execute(f"SELECT * FROM records WHERE {clause} ORDER BY updated_at DESC,id DESC LIMIT ? OFFSET ?", [*args,limit,offset]).fetchall()
    return {"items":[decode(row) for row in rows],"total":total,"limit":limit,"offset":offset}

@app.get("/api/v1/{resource}/{record_id}", response_model=Record)
def get(resource: str, record_id: int):
    valid(resource)
    with connect() as db: row=db.execute("SELECT * FROM records WHERE resource=? AND id=?",(resource,record_id)).fetchone()
    if not row: raise HTTPException(404,"Record not found")
    return decode(row)

@app.patch("/api/v1/{resource}/{record_id}", response_model=Record)
def update(resource: str, record_id: int, body: RecordUpdate):
    valid(resource); changes=body.model_dump(exclude_unset=True)
    if not changes: return get(resource,record_id)
    if "data" in changes: changes["data"]=json.dumps(changes["data"],ensure_ascii=False)
    fields=", ".join(f"{key}=?" for key in changes)
    with connect() as db:
        cur=db.execute(f"UPDATE records SET {fields},updated_at=CURRENT_TIMESTAMP WHERE resource=? AND id=?",[*changes.values(),resource,record_id])
        if not cur.rowcount: raise HTTPException(404,"Record not found")
        row=db.execute("SELECT * FROM records WHERE id=?",(record_id,)).fetchone()
    return decode(row)

@app.delete("/api/v1/{resource}/{record_id}", status_code=204)
def delete(resource: str, record_id: int):
    valid(resource)
    with connect() as db: cur=db.execute("DELETE FROM records WHERE resource=? AND id=?",(resource,record_id))
    if not cur.rowcount: raise HTTPException(404,"Record not found")
    return Response(status_code=204)
