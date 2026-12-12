"use client";

import { useState, useEffect } from "react";

export default function ErrorLookupPage() {
  const [chatMessage, setChatMessage] = useState("");
const [chatHistory, setChatHistory] = useState<{role: string, text: string}[]>([]);
const [aiLoading, setAiLoading] = useState(false);

  const [brands, setBrands] = useState<string[]>([]);
  const [models, setModels] = useState<string[]>([]);
  const [selectedBrand, setSelectedBrand] = useState("");
  const [selectedModel, setSelectedModel] = useState("");
  const [symptom, setSymptom] = useState("");
  const [searchResult, setSearchResult] = useState<any>(null);
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);

  const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000";

  useEffect(() => {
    fetch(`${API_URL}/api/errors/brands`)
      .then((res) => res.json())
      .then((data) => setBrands(data.brands));
  }, [API_URL]);

  useEffect(() => {
    if (selectedBrand) {
      fetch(`${API_URL}/api/errors/models?brand=${selectedBrand}`)
        .then((res) => res.json())
        .then((data) => setModels(data.models));
    }
  }, [selectedBrand, API_URL]);

  const handleSearch = async () => {
    if (!selectedBrand || !selectedModel || !symptom) return;
    setLoading(true);
    setSearchResult(null);
    setStep(1);

    try {
      const res = await fetch(
        `${API_URL}/api/errors/search?brand=${selectedBrand}&model=${selectedModel}&symptom=${symptom}`
      );
      const data = await res.json();
      if (res.ok) {
        setSearchResult(data);
      } else {
        alert(data.detail || "Error not found");
      }
    } catch (err) {
      alert("Failed to connect to backend");
    } finally {
      setLoading(false);
    }
  };

    const handleAiChat = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatMessage.trim()) return;
    
    const newHistory = [...chatHistory, { role: "user", text: chatMessage }];
    setChatHistory(newHistory);
    setChatMessage("");
    setAiLoading(true);

    try {
      // We add a 60 second timeout for Render's cold start
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 60000);

      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/ai/chat`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ 
          message: chatMessage,
          context: searchResult ? `Charger: ${searchResult.model}, Error: ${searchResult.error_code}` : ""
        }),
        signal: controller.signal
      });
      
      
      clearTimeout(timeoutId);
      const data = await res.json();
      
      if (!res.ok) {
        throw new Error(data.detail || "AI Server Error");
      }
      
      setChatHistory([...newHistory, { role: "ai", text: data.response }]);
    } catch (err: any) {
      const errorMsg = err.name === 'AbortError' 
        ? "Server is waking up from sleep. Please try again in 1 minute." 
        : err.message || "Failed to connect to AI.";
        
      setChatHistory([...newHistory, { role: "ai", text: `⚠️ ${errorMsg}` }]);
    } finally {
      setAiLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-8">Error Lookup</h1>
      
      <div className="bg-[#0A0E1A] border border-white/10 rounded-2xl p-6 mb-8 flex flex-col md:flex-row gap-4">
        <select 
          className="bg-[#050814] border border-white/10 rounded-lg p-3 text-white flex-1"
          onChange={(e) => { setSelectedBrand(e.target.value); setSelectedModel(""); }}
          value={selectedBrand}
        >
          <option value="">Select Brand</option>
          {brands.map((b) => <option key={b} value={b}>{b}</option>)}
        </select>

        <select 
          className="bg-[#050814] border border-white/10 rounded-lg p-3 text-white flex-1 disabled:opacity-50"
          onChange={(e) => setSelectedModel(e.target.value)}
          value={selectedModel}
          disabled={!selectedBrand}
        >
          <option value="">Select Model</option>
          {models.map((m) => <option key={m} value={m}>{m}</option>)}
        </select>

        <input 
          type="text" 
          placeholder="Symptom (e.g., Grounding Error)" 
          className="bg-[#050814] border border-white/10 rounded-lg p-3 text-white flex-1"
          value={symptom}
          onChange={(e) => setSymptom(e.target.value)}
        />

        <button 
          onClick={handleSearch}
          className="bg-[#DC143C] px-6 py-3 rounded-lg font-bold hover:bg-[#003893] transition-colors"
        >
          {loading ? "Searching..." : "Search"}
        </button>
      </div>

      {searchResult && (
        <div className="bg-[#0A0E1A] border border-white/10 rounded-2xl p-8">
          <div className="flex justify-between items-start mb-6 border-b border-white/10 pb-6">
            <div>
              <h2 className="text-2xl font-bold text-[#DC143C]">{searchResult.error_code}</h2>
              <p className="text-gray-400">{searchResult.model} | {searchResult.system_affected}</p>
            </div>
            <span className="px-3 py-1 bg-yellow-500/20 text-yellow-500 rounded-full text-sm font-bold">
              {searchResult.severity}
            </span>
          </div>

          {step === 1 && (
            <div>
              <div className="bg-[#050814] p-6 rounded-xl border border-white/5 mb-6">
                <h3 className="text-lg font-bold mb-2">Step 1 Question</h3>
                <p className="text-gray-300 leading-relaxed">{searchResult.step_1_question}</p>
              </div>
              <div className="flex gap-4">
                <button onClick={() => setStep(2)} className="flex-1 bg-green-600 py-4 rounded-xl font-bold hover:bg-green-500">YES</button>
                <button onClick={() => setStep(3)} className="flex-1 bg-red-600 py-4 rounded-xl font-bold hover:bg-red-500">NO</button>
              </div>
            </div>
          )}

          {step === 2 && (
            <div>
              <div className="bg-green-900/20 border border-green-500/30 p-6 rounded-xl mb-6">
                <h3 className="text-green-400 font-bold mb-2">Action (YES)</h3>
                <p className="text-gray-300">{searchResult.step_1_yes}</p>
              </div>
              <button onClick={() => setStep(4)} className="w-full bg-[#003893] py-4 rounded-xl font-bold hover:bg-[#DC143C]">Next Step →</button>
            </div>
          )}

          {step === 3 && (
            <div>
              <div className="bg-red-900/20 border border-red-500/30 p-6 rounded-xl mb-6">
                <h3 className="text-red-400 font-bold mb-2">Action (NO)</h3>
                <p className="text-gray-300">{searchResult.step_1_no}</p>
              </div>
              <button onClick={() => setStep(4)} className="w-full bg-[#003893] py-4 rounded-xl font-bold hover:bg-[#DC143C]">Next Step →</button>
            </div>
          )}

          {step === 4 && (
            <div>
              <div className="bg-[#050814] p-6 rounded-xl border border-white/5 mb-6">
                <h3 className="text-lg font-bold mb-2">Step 2 Question</h3>
                <p className="text-gray-300 leading-relaxed">{searchResult.step_2_question}</p>
              </div>
              <div className="flex gap-4 mb-8">
                <button onClick={() => setStep(5)} className="flex-1 bg-green-600 py-4 rounded-xl font-bold hover:bg-green-500">YES</button>
                <button onClick={() => setStep(6)} className="flex-1 bg-red-600 py-4 rounded-xl font-bold hover:bg-red-500">NO</button>
              </div>
            </div>
          )}

          {(step === 5 || step === 6) && (
            <div>
              <div className="bg-[#003893]/20 border border-[#003893] p-8 rounded-xl mb-6 text-center">
                <h3 className="text-2xl font-bold mb-4">Read this to the driver:</h3>
                <p className="text-xl text-white italic">"{searchResult.final_driver_instruction}"</p>
              </div>
              <div className="bg-[#050814] p-6 rounded-xl border border-white/10 mb-8">
                <h3 className="text-lg font-bold text-[#DC143C] mb-2">Helpdesk Action (For You)</h3>
                <p className="text-gray-300">{searchResult.final_helpdesk_action}</p>
              </div>
              <div className="flex gap-4">
                <button className="flex-1 bg-green-600 py-4 rounded-xl font-bold hover:bg-green-500">Mark Resolved</button>
                <button className="flex-1 bg-yellow-600 py-4 rounded-xl font-bold hover:bg-yellow-500">Awaiting Client</button>
                <button className="flex-1 bg-red-600 py-4 rounded-xl font-bold hover:bg-red-500">Forward to Field</button>
              </div>
            </div>
          )}
        </div>
      )}

        {/* AI CHAT WIDGET */}
  <div className="mt-8 bg-[#0A0E1A] border border-white/10 rounded-2xl p-6">
    <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
      🤖 AI Assistant
    </h3>
    
    <div className="h-48 overflow-y-auto bg-[#050814] rounded-xl p-4 mb-4 space-y-3 border border-white/5">
      {chatHistory.length === 0 && (
        <p className="text-gray-500 text-sm text-center mt-16">Ask me anything about this error or general EV troubleshooting.</p>
      )}
      {chatHistory.map((msg, idx) => (
        <div key={idx} className={`text-sm ${msg.role === 'user' ? 'text-right' : 'text-left'}`}>
          <span className={`inline-block p-3 rounded-xl max-w-[80%] ${msg.role === 'user' ? 'bg-[#DC143C] text-white' : 'bg-[#0A0E1A] text-gray-300 border border-white/10'}`}>
            {msg.text}
          </span>
        </div>
      ))}
      {aiLoading && <p className="text-gray-500 text-sm animate-pulse">AI is thinking...</p>}
    </div>

    <form onSubmit={handleAiChat} className="flex gap-2">
      <input 
        type="text" 
        value={chatMessage}
        onChange={(e) => setChatMessage(e.target.value)}
        placeholder="e.g., What if the car still won't charge after reset?"
        className="flex-1 bg-[#050814] border border-white/10 rounded-xl p-3 text-white outline-none focus:border-[#DC143C]"
      />
      <button type="submit" className="bg-[#DC143C] px-6 py-3 rounded-xl font-bold hover:bg-[#003893] transition-colors">
        Send
      </button>
    </form>
  </div>
  
    </div>
  );
}