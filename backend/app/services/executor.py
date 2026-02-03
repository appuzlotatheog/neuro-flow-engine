import asyncio
from app.models.flow import FlowGraph
from app.websocket.manager import manager
from app.services.optimizer import optimizer

class FlowExecutor:
    async def run_flow(self, flow: FlowGraph):
        # Topological sort or simple sequential execution for MVP
        for node in flow.nodes:
            # Notify frontend that node is running
            await manager.broadcast({
                "type": "NODE_STATUS",
                "node_id": node.id,
                "status": "running"
            })
            
            await asyncio.sleep(1) # Simulate work
            
            # Special case for Auto-Tuning node
            if node.type == "auto-tune":
                opt_result = await optimizer.optimize_node(node.id, node.data.config)
                await manager.broadcast({
                    "type": "OPTIMIZATION_RESULT",
                    "data": opt_result
                })
            
            # Notify frontend node finished
            await manager.broadcast({
                "type": "NODE_STATUS",
                "node_id": node.id,
                "status": "completed"
            })

executor = FlowExecutor()
