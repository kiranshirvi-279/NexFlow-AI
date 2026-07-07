from fastapi import APIRouter, HTTPException
from database.memory_db import approvals_db

router = APIRouter(
    prefix="/approvals",
    tags=["Approvals"]
)

@router.get("/")
def get_approvals():
    return approvals_db

@router.post("/{approval_id}/approve")
def approve_request(approval_id: str):
    global approvals_db
    for item in approvals_db:
        if item["id"] == approval_id:
            approvals_db.remove(item)
            return {"success": True, "action": "approve", "id": approval_id}
            
    raise HTTPException(status_code=404, detail="Approval request not found")

@router.post("/{approval_id}/reject")
def reject_request(approval_id: str):
    global approvals_db
    for item in approvals_db:
        if item["id"] == approval_id:
            approvals_db.remove(item)
            return {"success": True, "action": "reject", "id": approval_id}
            
    raise HTTPException(status_code=404, detail="Approval request not found")
