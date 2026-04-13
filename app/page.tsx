export default function WarRoom() {
  return (
    <main className="flex h-screen bg-obsidian text-clinicalWhite font-sans">
      
      {/* Left Panel: The AI Strategist Chat */}
      <section className="w-2/3 flex flex-col border-r border-slate">
        <header className="p-6 border-b border-slate bg-obsidian">
          <h1 className="text-2xl font-bold tracking-tight">Disaffected <span className="text-slate-400 font-normal">| Intelligence Core</span></h1>
          <p className="text-sm text-slate-400 mt-1">Lead Content Strategist & Archivist</p>
        </header>
        
        {/* Chat Output Area */}
        <div className="flex-1 p-6 overflow-y-auto space-y-4">
          <div className="bg-slate p-4 rounded border border-gray-800">
            <p className="text-sm font-semibold mb-2">System <span className="text-xs text-gray-500">11:00 AM</span></p>
            <p>Scanning latest upload: "The Architecture of Enabling." Extracted 421 comments. Triage complete. Awaiting your parameters, Boss.</p>
          </div>
        </div>

        {/* Chat Input Area */}
        <div className="p-4 bg-obsidian border-t border-slate">
          <input 
            type="text" 
            placeholder="Command the archivist..." 
            className="w-full bg-slate text-clinicalWhite border border-gray-700 rounded p-3 focus:outline-none focus:border-slate-400"
          />
        </div>
      </section>

      {/* Right Panel: Comment Evaluator Dashboard */}
      <section className="w-1/3 bg-obsidian flex flex-col">
        <header className="p-6 border-b border-slate">
          <h2 className="text-lg font-bold">Comment Triage</h2>
        </header>

        <div className="flex-1 p-4 overflow-y-auto space-y-3">
          {/* Signal Tag */}
          <div className="p-3 border-l-4 border-signalGreen bg-slate rounded-r">
             <span className="text-xs font-bold text-signalGreen uppercase tracking-wider">Signal Detected</span>
             <p className="text-sm mt-1">"This framework finally explains the dynamic with my sibling..."</p>
          </div>

          {/* Noise Tag */}
          <div className="p-3 border-l-4 border-slate bg-slate rounded-r opacity-70">
             <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">Noise</span>
             <p className="text-sm mt-1 italic">"Great video Josh!"</p>
          </div>

          {/* Bad Faith Tag */}
          <div className="p-3 border-l-4 border-crimson bg-slate rounded-r">
             <span className="text-xs font-bold text-crimson uppercase tracking-wider">Bad Faith / DARVO</span>
             <p className="text-sm mt-1">"You're just projecting your own issues onto everyone else here."</p>
          </div>
        </div>
      </section>

    </main>
  );
}
