import React, { memo } from 'react';
import { Handle, Position } from 'reactflow';
import { Terminal } from 'lucide-react';

export default memo(({ data }) => {
  return (
    <div className="px-4 py-2 shadow-md rounded-md bg-slate-800 border-2 border-slate-700 w-48">
      <div className="flex items-center space-x-2 border-b border-slate-700 pb-2 mb-2">
        <Terminal size={14} className="text-blue-400" />
        <span className="font-bold text-xs uppercase tracking-wider">{data.label}</span>
      </div>
      <div className="text-[10px] text-slate-400">
        Config: {JSON.stringify(data.config)}
      </div>
      <Handle type="target" position={Position.Top} className="w-2 h-2 !bg-blue-500" />
      <Handle type="source" position={Position.Bottom} className="w-2 h-2 !bg-blue-500" />
    </div>
  );
});
