import os
from pathlib import Path
os.environ["ATMANIRBHAR_DB"] = str(Path(__file__).parent / "test.db")
from fastapi.testclient import TestClient
from app.main import app

def test_complete_crud():
    with TestClient(app) as client:
        created=client.post("/api/v1/complaints",json={"name":"Broken handpump","ward":"4","data":{"priority":"high"}})
        assert created.status_code==201
        item=created.json(); record_id=item["id"]
        assert client.get(f"/api/v1/complaints/{record_id}").status_code==200
        listed=client.get("/api/v1/complaints",params={"ward":"4"}).json()
        assert listed["total"]==1
        updated=client.patch(f"/api/v1/complaints/{record_id}",json={"status":"resolved"}).json()
        assert updated["status"]=="resolved"
        assert client.delete(f"/api/v1/complaints/{record_id}").status_code==204
        assert client.get(f"/api/v1/complaints/{record_id}").status_code==404

