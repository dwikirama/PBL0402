/* eslint-disable react-hooks/exhaustive-deps */
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';

// === KONFIGURASI API (Sesuai Folder PBL0402) ===
const API_URL = 'http://localhost:5000/api/mobil';
const initialFormData = { merek: '', model: '', tahun: '', warna: '' };

const teamMembers = ['Yurida Zani', 'Aulia Zamaira', 'Muhammad Dwiki Ramadani', 'Dimas Hammam Abdillah', 'Ali Sofyan'];

// ==========================================
// 1. HALAMAN WELCOME (VERSI RINGKAS)
// ==========================================
const WelcomePage = () => {
  return (
    <div className="relative w-full min-h-screen font-sans text-white overflow-hidden">
      {/* Background Image */}
      <img 
        src="https://images.unsplash.com/photo-1519681393784-d120267933ba?q=80&w=2070" 
        alt="Mountain background"
        className="absolute top-0 left-0 object-cover w-full h-full"
      />
      
      {/* Overlay Gelap */}
      <div className="absolute top-0 left-0 w-full h-full bg-black/70"></div>
      
      <div className="relative z-10 flex flex-col items-center justify-center w-full min-h-screen p-8 text-center">
        {/* Judul Utama */}
        <h1 className="text-6xl font-bold md:text-8xl font-playfair">
          Tadika Mesra
        </h1>
        
        {/* H2: Nama Folder */}
        <h2 className="text-2xl md:text-3xl font-light text-orange-400 mb-4 tracking-widest uppercase">
          PBL0402 - Web Service
        </h2>
        
        {/* P: Satu Baris Saja */}
        <p className="max-w-3xl text-lg md:text-xl text-white/80 leading-relaxed mb-10">
          Sistem manajemen inventaris mobil berbasis React.js, Node.js, dan SQLite 
        </p>
        
        {/* Tombol Navigasi */}
        <div className="flex flex-col gap-4 sm:flex-row">
          <Link 
            to="/pbl0402" 
            className="px-12 py-4 font-bold text-center text-white transition-all duration-300 transform bg-orange-700 hover:bg-orange-600 rounded-full hover:scale-105 shadow-2xl uppercase tracking-widest"
          >
            Masuk Ke Dashboard
          </Link>
        </div>
        
        {/* Anggota Tim */}
        <div className="mt-20">
          <h3 className="tracking-widest uppercase text-orange-300/60 text-xs font-bold mb-4">Developed By Team</h3>
          <div className="flex flex-wrap justify-center gap-x-8 gap-y-3">
            {teamMembers.map((member, index) => (
              <span key={index} className="text-sm font-medium text-white/60">{member}</span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

// ==========================================
// 2. HALAMAN UTAMA (DASHBOARD MOBIL)
// ==========================================
const MobilCrudPage = () => {
  const [mobilList, setMobilList] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [formData, setFormData] = useState(initialFormData);
  const [editingId, setEditingId] = useState(null);
  const [isConnected, setIsConnected] = useState(false);

  const fetchMobil = async () => {
    try {
      const response = await axios.get(API_URL, { params: { q: searchTerm } });
      setMobilList(response.data.data);
      setIsConnected(true);
    // eslint-disable-next-line no-unused-vars
    } catch (error) {
      setIsConnected(false);
    }
  };

  useEffect(() => { fetchMobil(); }, [searchTerm]);

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await axios.put(`${API_URL}/${editingId}`, formData);
      } else {
        await axios.post(API_URL, formData);
      }
      setFormData(initialFormData);
      setEditingId(null);
      fetchMobil();
    // eslint-disable-next-line no-unused-vars
    } catch (error) { alert("Gagal menyimpan data."); }
  };

  return (
    <div className="bg-slate-50 min-h-screen">
      <nav className="bg-white border-b border-slate-200 px-8 py-4 flex justify-between items-center sticky top-0 z-50">
        <div className="flex items-center gap-4">
          <Link to="/" className="text-slate-400 hover:text-slate-900 font-medium">← Home</Link>
          <h2 className="text-xl font-bold text-slate-800 italic">PBL0402 CRUDS</h2>
        </div>
        <div className="flex items-center gap-3 px-4 py-2 bg-slate-100 rounded-full border border-slate-200 shadow-sm">
          <div className={`w-2.5 h-2.5 rounded-full ${isConnected ? 'bg-emerald-500 animate-pulse' : 'bg-red-500'}`}></div>
          <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">
            {isConnected ? 'API Terhubung : http://localhost:5000' : 'API Tidak Terhubung'}
          </span>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto p-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-4">
          <div className="bg-white p-8 rounded-3xl shadow-xl border border-slate-100">
            <h3 className="text-lg font-black text-slate-900 mb-6 uppercase tracking-tight">Input Data</h3>
            <form onSubmit={handleFormSubmit} className="space-y-4">
              <input name="merek" placeholder="Merek" value={formData.merek} onChange={(e) => setFormData({...formData, merek: e.target.value})} className="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 transition-all" required />
              <input name="model" placeholder="Model" value={formData.model} onChange={(e) => setFormData({...formData, model: e.target.value})} className="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 transition-all" required />
              <div className="grid grid-cols-2 gap-4">
                <input type="number" name="tahun" placeholder="Tahun" value={formData.tahun} onChange={(e) => setFormData({...formData, tahun: e.target.value})} className="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl outline-none" />
                <input name="warna" placeholder="Warna" value={formData.warna} onChange={(e) => setFormData({...formData, warna: e.target.value})} className="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl outline-none" />
              </div>
              <button type="submit" className="w-full py-4 bg-slate-900 text-white font-bold rounded-xl hover:bg-slate-800 transition-all">
                {editingId ? 'Update Data' : 'Simpan Data'}
              </button>
            </form>
          </div>
        </div>

        <div className="lg:col-span-8 space-y-6">
          <input 
            type="text" 
            placeholder="Search..." 
            value={searchTerm} 
            onChange={(e) => setSearchTerm(e.target.value)} 
            className="w-full p-5 bg-white border border-slate-100 rounded-2xl shadow-lg outline-none"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {mobilList.map((mobil) => (
              <div key={mobil.id} className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm hover:shadow-xl transition-all group">
                <div className="flex justify-between items-start">
                  <div>
                    <h4 className="text-[10px] font-black text-blue-500 uppercase mb-1">{mobil.merek}</h4>
                    <h3 className="text-xl font-bold text-slate-900">{mobil.model}</h3>
                  </div>
                  <div className="flex gap-2">
                    <button onClick={() => {setEditingId(mobil.id); setFormData(mobil); window.scrollTo({top:0, behavior:'smooth'});}} className="text-slate-400 hover:text-amber-500">✎</button>
                    <button onClick={async () => { if(confirm("Hapus?")) { await axios.delete(`${API_URL}/${mobil.id}`); fetchMobil(); } }} className="text-slate-400 hover:text-red-500">🗑</button>
                  </div>
                </div>
                <div className="mt-5 flex gap-3 text-[10px] font-bold text-slate-500">
                  <span>📅 {mobil.tahun || '-'}</span>
                  <span>🎨 {mobil.warna || '-'}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
};

// ==========================================
// 3. ROUTER UTAMA
// ==========================================
export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<WelcomePage />} />
        <Route path="/pbl0402" element={<MobilCrudPage />} />
      </Routes>
    </Router>
  );
}