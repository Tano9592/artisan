
const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:4000/api';

export async function getCategories(){ const res = await fetch(`${API_BASE}/categories`); if(!res.ok) throw new Error('API'); return res.json(); }
export async function getArtisans(opts = {}){ const params = new URLSearchParams(); if(opts.category) params.append('category', opts.category); if(opts.search) params.append('search', opts.search); const url = `${API_BASE}/artisans${params.toString() ? `?${params}` : ''}`; const res = await fetch(url); if(!res.ok) throw new Error('API'); return res.json(); }
export async function getArtisan(id){ const res = await fetch(`${API_BASE}/artisans/${id}`); if(!res.ok) throw new Error('API'); return res.json(); }
export async function sendContact(data){ const res = await fetch(`${API_BASE}/contact`, {method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify(data)}); return res.json(); }
