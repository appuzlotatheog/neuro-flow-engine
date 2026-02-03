from pydantic import BaseModel
from typing import List, Dict, Any, Optional

class NodeData(BaseModel):
    label: str
    type: str
    config: Dict[str, Any] = {}
    status: Optional[str] = "idle"

class Node(BaseModel):
    id: str
    type: str
    position: Dict[str, float]
    data: NodeData

class Edge(BaseModel):
    id: str
    source: str
    target: str

class FlowGraph(BaseModel):
    nodes: List[Node]
    edges: List[Edge]

class ExecutionRequest(BaseModel):
    flow: FlowGraph
    input_data: Dict[str, Any]
