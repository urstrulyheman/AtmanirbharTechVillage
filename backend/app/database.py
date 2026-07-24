import os
from pathlib import Path
from sqlalchemy import JSON, Column, DateTime, Index, Integer, MetaData, String, Table, create_engine, func, select
from sqlalchemy.engine import Engine

default_db = Path(__file__).parents[1] / "data" / "village.db"
DATABASE_URL = os.getenv("DATABASE_URL", f"sqlite:///{default_db.as_posix()}")
if DATABASE_URL.startswith("postgres://"):
    DATABASE_URL = DATABASE_URL.replace("postgres://", "postgresql+psycopg://", 1)
elif DATABASE_URL.startswith("postgresql://"):
    DATABASE_URL = DATABASE_URL.replace("postgresql://", "postgresql+psycopg://", 1)
elif DATABASE_URL.startswith("sqlite"):
    default_db.parent.mkdir(parents=True, exist_ok=True)

engine: Engine = create_engine(DATABASE_URL, pool_pre_ping=True)
metadata = MetaData()
records = Table(
    "records", metadata,
    Column("id", Integer, primary_key=True),
    Column("resource", String(80), nullable=False),
    Column("name", String(160), nullable=False),
    Column("status", String(40), nullable=False, server_default="draft"),
    Column("village", String(100), nullable=False, server_default="Devpur"),
    Column("ward", String(40)),
    Column("data", JSON, nullable=False, default=dict),
    Column("created_at", DateTime(timezone=True), nullable=False, server_default=func.now()),
    Column("updated_at", DateTime(timezone=True), nullable=False, server_default=func.now(), onupdate=func.now()),
    Index("records_resource_status_idx", "resource", "status"),
    Index("records_village_ward_idx", "village", "ward"),
)

def init_db() -> None:
    metadata.create_all(engine)

def ping_db() -> bool:
    with engine.connect() as connection:
        connection.execute(select(1))
    return True

def create_record(resource: str, values: dict):
    with engine.begin() as connection:
        record_id = connection.execute(records.insert().values(resource=resource, **values)).inserted_primary_key[0]
        return dict(connection.execute(select(records).where(records.c.id == record_id)).mappings().one())

def get_record(resource: str, record_id: int):
    with engine.connect() as connection:
        row = connection.execute(select(records).where(records.c.resource == resource, records.c.id == record_id)).mappings().first()
        return dict(row) if row else None

def list_records(resource: str, filters: dict, query: str | None, limit: int, offset: int):
    conditions = [records.c.resource == resource]
    conditions += [getattr(records.c, key) == value for key, value in filters.items() if value is not None]
    if query:
        conditions.append(records.c.name.ilike(f"%{query}%"))
    with engine.connect() as connection:
        total = connection.execute(select(func.count()).select_from(records).where(*conditions)).scalar_one()
        rows = connection.execute(select(records).where(*conditions).order_by(records.c.updated_at.desc(), records.c.id.desc()).limit(limit).offset(offset)).mappings().all()
    return [dict(row) for row in rows], total

def update_record(resource: str, record_id: int, values: dict):
    with engine.begin() as connection:
        result = connection.execute(records.update().where(records.c.resource == resource, records.c.id == record_id).values(**values, updated_at=func.now()))
        if not result.rowcount:
            return None
        return dict(connection.execute(select(records).where(records.c.id == record_id)).mappings().one())

def delete_record(resource: str, record_id: int) -> bool:
    with engine.begin() as connection:
        return bool(connection.execute(records.delete().where(records.c.resource == resource, records.c.id == record_id)).rowcount)

