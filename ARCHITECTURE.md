# NeuroFlow Architecture

## System Overview

NeuroFlow follows a decoupled client-server architecture designed for low-latency feedback loops.

### 1. The Execution Engine (Backend)
- **FastAPI**: Provides a RESTful interface for graph management and a WebSocket gateway for real-time telemetry.
- **Topological Executor**: Parses the `FlowGraph` (JSON) and executes nodes in dependency order.
- **Optimizer Service**: A background service that implements the "Auto-Tune" logic. It uses a mock RL loop that can be extended to support `stable-baselines3` or custom PPO implementations.

### 2. The Visual Interface (Frontend)
- **React Flow**: Handles the heavy lifting of the node-edge canvas.
- **Zustand**: Manages the global state of the graph, ensuring synchronization between the UI and the backend execution state.
- **Real-time Telemetry**: Subscribes to `/ws` to update node colors and status indicators (running, completed, optimizing).

## Data Flow
1. User designs a graph in the **Frontend**.
2. Frontend sends the graph schema to `/api/v1/flows/execute`.
3. Backend creates a background task.
4. Backend streams progress updates via **WebSocket**.
5. Optimizer node calculates "Reward" scores and suggests config updates back to the UI.

## Node Schema
```json
{
  "id": "node_1",
  "type": "auto-tune",
  "data": {
    "config": {
      "temperature": 0.7,
      "prompt_template": "..."
    }
  }
}
```
