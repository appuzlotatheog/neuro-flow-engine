import React, { useCallback, useEffect } from 'react';
import ReactFlow, { 
  Background, 
  Controls, 
  Panel 
} from 'reactflow';
import 'reactflow/dist/style.css';
import useStore from './store/useStore';
import PromptNode from './components/nodes/PromptNode';
import AutoTuneNode from './components/nodes/AutoTuneNode';
import { Play, Activity, Github, Cpu } from 'lucide-react';

const nodeTypes = {
  prompt: PromptNode,
  'auto-tune': AutoTuneNode,
};

function App() {
  const { 
    nodes, 
    edges, 
    onNodesChange, 
    onEdgesChange, 
    onConnect,
    updateNodeStatus
  } = useStore();

  useEffect(() => {
    // Setup WebSocket connection
    const socket = new WebSocket('ws://localhost:8000/ws');
    
    socket.onmessage = (event) => {
      const message = JSON.parse(event.data);
      if (message.type === 'NODE_STATUS') {
        updateNodeStatus(message.node_id, message.status);
      }
      if (message.type === 'OPTIMIZATION_RESULT') {
        console.log('Optimization Step:', message.data);
      }
    };

    return () => socket.close();
  }, [updateNodeStatus]);

  const onExecute = async () => {
    const response = await fetch('http://localhost:8000/api/v1/flows/execute', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        flow: { nodes, edges },
        input_data: {}
      }),
    });
    const result = await response.json();
    console.log('Execution triggered:', result);
  };

  return (
    <div className="flex h-screen w-full bg-[#0f172a] text-slate-200 overflow-hidden">
      {/* Sidebar */}
      <div className="w-64 border-r border-slate-800 bg-[#0f172a] flex flex-col">
        <div className="p-6 border-b border-slate-800 flex items-center space-x-3">
          <div className="bg-indigo-600 p-2 rounded-lg">
            <Cpu size={24} className="text-white" />
          </div>
          <div>
            <h1 className="font-bold text-lg leading-tight">NeuroFlow</h1>
            <p className="text-[10px] text-slate-500 font-mono tracking-tighter">ENGINE V0.1.0-ALPHA</p>
          </div>
        </div>
        
        <div className="flex-1 p-4 space-y-4">
          <div className="text-[11px] font-bold text-slate-500 uppercase tracking-widest px-2">Components</div>
          <div className="space-y-2">
            <div className="p-3 bg-slate-800/50 border border-slate-700 rounded-md text-sm hover:border-indigo-500 transition-colors cursor-grab flex items-center space-x-3">
              <Activity size={16} className="text-indigo-400" />
              <span>Prompt Node</span>
            </div>
            <div className="p-3 bg-slate-800/50 border border-slate-700 rounded-md text-sm hover:border-indigo-500 transition-colors cursor-grab flex items-center space-x-3">
              <Activity size={16} className="text-yellow-400" />
              <span>Auto-Tune RL</span>
            </div>
          </div>
        </div>

        <div className="p-4 border-t border-slate-800">
           <button 
             onClick={onExecute}
             className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-bold py-3 px-4 rounded-lg flex items-center justify-center space-x-2 transition-all active:scale-95 shadow-lg shadow-indigo-500/20"
           >
             <Play size={18} fill="currentColor" />
             <span>RUN WORKFLOW</span>
           </button>
        </div>
      </div>

      {/* Canvas Area */}
      <div className="flex-1 relative">
        <ReactFlow
          nodes={nodes}
          edges={edges}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onConnect={onConnect}
          nodeTypes={nodeTypes}
          fitView
          className="bg-slate-900"
        >
          <Background color="#334155" gap={20} />
          <Controls className="bg-slate-800 border-slate-700 fill-slate-200" />
          <Panel position="top-right" className="bg-slate-800/80 backdrop-blur-md p-2 rounded-lg border border-slate-700 flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
              <span className="text-xs font-medium">Core Connected</span>
            </div>
            <Github size={18} className="text-slate-400 hover:text-white cursor-pointer" />
          </Panel>
        </ReactFlow>
      </div>
    </div>
  );
}

export default App;
