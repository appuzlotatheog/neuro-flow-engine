import { create } from 'zustand';
import { addEdge, applyNodeChanges, applyEdgeChanges } from 'reactflow';

const useStore = create((set, get) => ({
  nodes: [
    {
      id: '1',
      type: 'prompt',
      position: { x: 250, y: 5 },
      data: { label: 'Input Prompt', config: { prompt: "Hello AI" } },
    },
    {
      id: '2',
      type: 'auto-tune',
      position: { x: 100, y: 150 },
      data: { label: 'RL Optimizer', config: { temperature: 0.7 } },
    },
  ],
  edges: [
    { id: 'e1-2', source: '1', target: '2' },
  ],
  
  onNodesChange: (changes) => {
    set({
      nodes: applyNodeChanges(changes, get().nodes),
    });
  },
  onEdgesChange: (changes) => {
    set({
      edges: applyEdgeChanges(changes, get().edges),
    });
  },
  onConnect: (connection) => {
    set({
      edges: addEdge(connection, get().edges),
    });
  },
  
  updateNodeStatus: (nodeId, status) => {
    set({
      nodes: get().nodes.map((node) => 
        node.id === nodeId ? { ...node, className: status } : node
      ),
    });
  },
  
  setNodes: (nodes) => set({ nodes }),
  setEdges: (edges) => set({ edges }),
}));

export default useStore;
