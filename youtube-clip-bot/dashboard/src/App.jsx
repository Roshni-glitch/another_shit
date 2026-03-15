import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Plus, Trash2, Radio, Video, ExternalLink, Activity } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const API_BASE = 'http://localhost:3001/api';

function App() {
  const [channels, setChannels] = useState([]);
  const [newUrl, setNewUrl] = useState('');
  const [newName, setNewName] = useState('');
  const [loading, setLoading] = useState(false);

  const fetchChannels = async () => {
    try {
      const res = await axios.get(`${API_BASE}/channels`);
      setChannels(res.data);
    } catch (err) {
      console.error("Failed to fetch channels", err);
    }
  };

  useEffect(() => {
    fetchChannels();
    const interval = setInterval(fetchChannels, 10000);
    return () => clearInterval(interval);
  }, []);

  const addChannel = async (e) => {
    e.preventDefault();
    if (!newUrl || !newName) return;
    setLoading(true);
    try {
      await axios.post(`${API_BASE}/channels`, { url: newUrl, name: newName });
      setNewUrl('');
      setNewName('');
      fetchChannels();
    } catch (err) {
      alert("Failed to add channel: " + err.response?.data?.error || err.message);
    } finally {
      setLoading(false);
    }
  };

  const removeChannel = async (url) => {
    if (!confirm("Are you sure you want to remove this channel?")) return;
    try {
      await axios.delete(`${API_BASE}/channels`, { data: { url } });
      fetchChannels();
    } catch (err) {
      alert("Failed to remove channel");
    }
  };

  return (
    <div className="min-h-screen bg-[#0f172a] text-slate-200 p-6 md:p-12">
      {/* Background blobs */}
      <div className="fixed top-0 left-0 w-full h-full overflow-hidden -z-10 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/20 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-secondary/20 rounded-full blur-[120px]"></div>
      </div>

      <div className="max-w-6xl mx-auto">
        <header className="mb-12 text-center md:text-left">
          <motion.h1 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-black tracking-tight mb-4 gradient-text"
          >
            StreamClip AI
          </motion.h1>
          <p className="text-slate-400 text-lg max-w-2xl">
            Monitor multiple YouTube Live streams simultaneously. 
            Automatically capture clips with a simple <code className="bg-slate-800 px-2 py-0.5 rounded text-primary">!clip</code> command.
          </p>
        </header>

        <section className="mb-12">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="glass rounded-3xl p-8 shadow-2xl"
          >
            <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
              <Plus className="text-primary" /> Add New Channel
            </h2>
            <form onSubmit={addChannel} className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <input 
                type="text" 
                placeholder="Channel Name (e.g. My Favorite Streamer)"
                className="bg-slate-900/50 border border-slate-700/50 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all font-medium"
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
              />
              <input 
                type="text" 
                placeholder="YouTube Channel URL"
                className="bg-slate-900/50 border border-slate-700/50 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all font-medium"
                value={newUrl}
                onChange={(e) => setNewUrl(e.target.value)}
              />
              <button 
                type="submit"
                disabled={loading}
                className="bg-gradient-to-r from-primary to-secondary hover:from-primary/80 hover:to-secondary/80 text-white font-bold py-3 px-6 rounded-xl transition-all shadow-lg shadow-primary/20 flex items-center justify-center gap-2 disabled:opacity-50"
              >
                {loading ? <Activity className="animate-spin" /> : <Video size={20} />}
                Start Monitoring
              </button>
            </form>
          </motion.div>
        </section>

        <section>
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold">Active Monitors</h2>
            <div className="px-3 py-1 bg-primary/10 border border-primary/20 rounded-full text-xs font-bold text-primary flex items-center gap-2">
              <span className="w-2 h-2 bg-primary rounded-full animate-pulse"></span>
              LIVE SYNCING
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <AnimatePresence>
              {channels.map((ch) => (
                <motion.div 
                  key={ch.url}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  className="glass rounded-2xl overflow-hidden hover:border-primary/50 transition-colors group"
                >
                  <div className="p-6">
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <h3 className="font-bold text-xl mb-1 line-clamp-1">{ch.name}</h3>
                        <a 
                          href={ch.url} 
                          target="_blank" 
                          rel="noreferrer"
                          className="text-xs text-slate-400 flex items-center gap-1 hover:text-primary transition-colors"
                        >
                          View Channel <ExternalLink size={12} />
                        </a>
                      </div>
                      <button 
                        onClick={() => removeChannel(ch.url)}
                        className="p-2 text-slate-500 hover:text-red-400 hover:bg-red-400/10 rounded-lg transition-all"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>

                    <div className="flex items-center gap-4 mt-6">
                      <div className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-black ${ch.isLive ? 'bg-red-500/10 text-red-500 border border-red-500/20' : 'bg-slate-800 text-slate-400 border border-slate-700'}`}>
                        <Radio size={14} className={ch.isLive ? 'animate-pulse' : ''} />
                        {ch.isLive ? 'STREAMING' : 'OFFLINE'}
                      </div>
                      {ch.isLive && (
                         <div className="text-[10px] text-slate-500 font-mono">
                            ID: {ch.liveId}
                         </div>
                      )}
                    </div>
                  </div>
                  <div className="h-1 w-full bg-slate-800">
                    <motion.div 
                      className="h-full bg-gradient-to-r from-primary to-secondary"
                      initial={{ width: 0 }}
                      animate={{ width: "100%" }}
                      transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                    />
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>

            {channels.length === 0 && (
              <div className="col-span-full border-2 border-dashed border-slate-700 rounded-3xl p-12 text-center text-slate-500">
                <Video size={48} className="mx-auto mb-4 opacity-20" />
                <p className="text-lg">No channels monitored yet.</p>
                <p className="text-sm">Add a channel above to start clipping!</p>
              </div>
            )}
          </div>
        </section>

        <footer className="mt-24 text-center text-slate-500 text-sm pb-12">
          <p>© 2026 StreamClip AI. Powered by yt-dlp & FFmpeg.</p>
        </footer>
      </div>
    </div>
  );
}

export default App;
