import React, { useState } from 'react';
import { Button } from '../components/ui/Button';
import { Terminal, Play, Save } from 'lucide-react';

const CustomFeatures = () => {
  const [code, setCode] = useState('// Add your custom Javascript / React component logic here\n\nfunction CustomWidget() {\n  return (\n    <div style={{ padding: 20, background: "rgba(59, 130, 246, 0.1)", borderRadius: 8 }}>\n      <h3 style={{ margin: "0 0 8px 0", color: "#f8fafc" }}>My Custom integration</h3>\n      <p style={{ margin: 0, color: "#94a3b8", fontSize: "14px" }}>Loaded via Pixel Customization Engine</p>\n    </div>\n  );\n}\n\nrender(<CustomWidget />);');

  return (
    <div className="animate-fade-in flex flex-col h-full" style={{ maxWidth: 1400, margin: '0 auto', minHeight: 'calc(100vh - 120px)' }}>
      <div className="page-header flex-between mb-8 flex-shrink-0">
        <div>
          <h1>Custom Features (Developer)</h1>
          <p>Inject custom JS/React widgets directly into your workspace.</p>
        </div>
        <Button icon={Save}>Save Extension</Button>
      </div>

      <div className="glass-panel overflow-hidden flex flex-1">
        <div className="w-1/2 border-r border-color flex flex-col">
          <div className="p-3 border-b flex-center justify-start gap-2 bg-slate-900 border-color">
            <Terminal size={16} className="text-muted" />
            <span className="text-sm font-medium text-secondary">extension.jsx</span>
          </div>
          <textarea
            className="flex-1 p-4 bg-transparent text-sm w-full outline-none resize-none"
            style={{ fontFamily: 'monospace', color: '#60a5fa', lineHeight: 1.6 }}
            value={code}
            onChange={(e) => setCode(e.target.value)}
            spellCheck="false"
          />
        </div>
        <div className="w-1/2 flex flex-col bg-slate-950">
          <div className="p-3 border-b flex-between bg-slate-900 border-color">
            <span className="text-sm font-medium text-secondary flex-center gap-2"><Play size={16}/> Preview Area</span>
            <span className="badge-primary px-2 text-xs">Live</span>
          </div>
          <div className="p-8">
             <div style={{ padding: 20, background: "rgba(59, 130, 246, 0.1)", borderRadius: 8, border: "1px solid rgba(59, 130, 246, 0.3)" }}>
                <h3 className="mb-2 text-white font-medium" style={{ marginTop: 0 }}>My Custom Integration</h3>
                <p className="text-muted text-sm m-0">Loaded via Pixel Customization Engine. In production, this would execute the JS injected on the left using a safe sandbox like iframe or ShadowDOM.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CustomFeatures;
