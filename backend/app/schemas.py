from datetime import datetime
from typing import Any
from pydantic import BaseModel, ConfigDict, Field

class RecordCreate(BaseModel):
    name: str = Field(min_length=1, max_length=160)
    status: str = Field(default="draft", min_length=1, max_length=40)
    village: str = Field(default="Devpur", max_length=100)
    ward: str | None = Field(default=None, max_length=40)
    data: dict[str, Any] = Field(default_factory=dict)

class RecordUpdate(BaseModel):
    name: str | None = Field(default=None, min_length=1, max_length=160)
    status: str | None = Field(default=None, min_length=1, max_length=40)
    village: str | None = Field(default=None, max_length=100)
    ward: str | None = Field(default=None, max_length=40)
    data: dict[str, Any] | None = None

class Record(RecordCreate):
    model_config = ConfigDict(from_attributes=True)
    id: int
    resource: str
    created_at: datetime
    updated_at: datetime

class Page(BaseModel):
    items: list[Record]
    total: int
    limit: int
    offset: int

