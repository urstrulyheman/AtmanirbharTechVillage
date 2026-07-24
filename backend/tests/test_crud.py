import os
from pathlib import Path
os.environ["DATABASE_URL"] = f"sqlite:///{(Path(__file__).parent / 'test.db').as_posix()}"
from fastapi.testclient import TestClient
from app.main import app
from app.catalog import RESOURCES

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

def test_gram_mitra_requires_server_key(monkeypatch):
    monkeypatch.delenv("OPENAI_API_KEY", raising=False)
    with TestClient(app) as client:
        response=client.post("/api/v1/gram-mitra/chat",json={"message":"नमस्ते"})
        assert response.status_code==503
        assert "not configured" in response.json()["detail"]

def test_every_resource_supports_complete_crud():
    with TestClient(app) as client:
        assert client.get("/api/v1/resources").json()["count"] == len(RESOURCES) == 46
        for resource in RESOURCES:
            created = client.post(f"/api/v1/{resource}", json={
                "name": f"CRUD audit {resource}", "status": "draft",
                "village": "Atmanirbhar Gram", "ward": "1", "data": {"audit": True},
            })
            assert created.status_code == 201, resource
            record_id = created.json()["id"]
            assert client.get(f"/api/v1/{resource}/{record_id}").status_code == 200, resource
            result = client.get(f"/api/v1/{resource}", params={"q": "CRUD audit"})
            assert result.status_code == 200 and result.json()["total"] >= 1, resource
            updated = client.patch(f"/api/v1/{resource}/{record_id}", json={"status": "verified"})
            assert updated.status_code == 200 and updated.json()["status"] == "verified", resource
            assert client.delete(f"/api/v1/{resource}/{record_id}").status_code == 204, resource
