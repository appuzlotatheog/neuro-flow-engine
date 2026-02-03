import React, { memo } from 'react';
import { Handle, Position } from 'reactflow';
import { Zap } from 'lucide-react';

export default memo(({ data }) => {
  return (
    <div className="px-4 py-2 shadow-md rounded-md bg-indigo-900/40 border-2 border-indigo-500/50 w-48">
      <div className="flex items-center space-x-2 border-b border-indigo-500/30 pb-2 mb-2">
        <Zap size={14} className="text-yellow-400 fill-yellow-400" />
        <span className="font-bold text-xs uppercase tracking-wider">Auto-Tune Engine</span>
      </div>
      <div className="text-[10px] text-indigo-200">
        RL Feedback Loop Active
      </div>
      <div className="mt-2 h-1 w-full bg-indigo-900 rounded-full overflow-hidden">
        <div className="h-full bg-yellow-400 w-2/3 animate-pulse"></div>
      </div>
      <Handle type="target" position={Position.Top} className="w-2 h-2 !bg-yellow-500" />
      <Handle type="source" position={Position.Bottom} className="w-2 h-2 !bg-yellow-500" />
    </div>
  );
});
