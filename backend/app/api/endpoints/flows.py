from fastapi import APIRouter, BackgroundTasks
from app.models.flow import ExecutionRequest
from app.services.executor import executor

router = APIRouter()

@router.post("/execute")
async def execute_flow(request: ExecutionRequest, background_tasks: BackgroundTasks):
    # Run graph in background to keep API responsive
    background_tasks.add_task(executor.run_flow, request.flow)
    return {"status": "Execution started", "nodes_count": len(request.flow.nodes)}

@router.get("/health")
async def health_check():
    return {"status": "ok"}
