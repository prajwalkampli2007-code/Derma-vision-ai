"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { getNearbyHospitals, getUserLocation, geocodeLocation, Hospital } from "@/lib/maps";

export default function HospitalMap() {
  const [hospitals, setHospitals] = useState<Hospital[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [locationDenied, setLocationDenied] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [mapCenter, setMapCenter] = useState<{ lat: number; lon: number } | null>(null);
  const [searched, setSearched] = useState(false);

  async function findHospitals() {
    setLoading(true); setError(""); setHospitals([]);
    const location = await getUserLocation();
    if (!location) { setLocationDenied(true); setLoading(false); return; }
    setMapCenter(location);
    const results = await getNearbyHospitals(location.lat, location.lon);
    if (results.length === 0) setError("No hospitals found nearby. Try searching by area name.");
    setHospitals(results); setSearched(true); setLoading(false);
  }

  async function searchByArea() {
    if (!searchQuery.trim()) return;
    setLoading(true); setError(""); setHospitals([]);
    const location = await geocodeLocation(searchQuery);
    if (!location) { setError("Could not find that location. Try a different area name."); setLoading(false); return; }
    setMapCenter(location);
    const results = await getNearbyHospitals(location.lat, location.lon);
    if (results.length === 0) setError("No hospitals found. Try a nearby city name.");
    setHospitals(results); setSearched(true); setLoading(false);
  }

  const mapUrl = mapCenter
    ? `https://www.openstreetmap.org/export/embed.html?bbox=${mapCenter.lon - 0.05},${mapCenter.lat - 0.05},${mapCenter.lon + 0.05},${mapCenter.lat + 0.05}&layer=mapnik&marker=${mapCenter.lat},${mapCenter.lon}`
    : "";

  return (
    <div className="space-y-4">
      <div className="glass p-5">
        <h2 className="mb-4 flex items-center gap-2 text-lg font-bold">🏥 Nearby Dermatologists and Hospitals</h2>
        <div className="mb-4 flex gap-2">
          <input value={searchQuery} onChange={e => setSearchQuery(e.target.value)} onKeyDown={e => e.key === "Enter" && searchByArea()}
            placeholder="Search by area e.g. Bengaluru or Chennai"
            className="flex-1 rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm text-white placeholder-gray-500 focus:border-cyan-400/50 focus:outline-none" />
          <button onClick={searchByArea} disabled={loading}
            className="rounded-xl gradient-bg px-4 py-2.5 text-sm font-semibold transition hover:opacity-90 disabled:opacity-50">Search</button>
        </div>
        {!searched && !loading && (
          <button onClick={findHospitals}
            className="w-full rounded-xl gradient-bg py-3 text-sm font-semibold transition hover:opacity-90">
            📍 Use My Location
          </button>
        )}
        {locationDenied && <p className="mt-2 text-xs text-amber-400">Location access denied. Use the search box above.</p>}
        {loading && (
          <div className="flex items-center justify-center gap-3 py-8">
            <div className="h-6 w-6 animate-spin rounded-full border-2 border-cyan-400/30 border-t-cyan-400" />
            <span className="text-sm text-gray-400">Finding hospitals near you...</span>
          </div>
        )}
        {error && !loading && (
          <div className="rounded-xl border border-red-500/20 bg-red-500/10 p-4"><p className="text-sm text-red-400">{error}</p></div>
        )}
      </div>

      {mapCenter && !loading && (
        <div className="overflow-hidden rounded-2xl border border-white/5">
          <iframe src={mapUrl} width="100%" height="220"
            style={{ border: "none", filter: "invert(90%) hue-rotate(180deg) brightness(0.85)" }}
            title="Hospitals map" loading="lazy" />
        </div>
      )}

      {hospitals.length > 0 && (
        <div className="space-y-3">
          <p className="text-sm text-gray-400">Found {hospitals.length} hospitals nearby</p>
          {hospitals.map((h, i) => (
            <motion.div key={h.id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.07 }}
              className="glass border border-white/5 p-4 transition hover:border-cyan-400/20">
              <div className="flex items-start justify-between">
                <div className="min-w-0 flex-1">
                  <h3 className="truncate font-semibold text-sm">{h.name}</h3>
                  <p className="mt-0.5 truncate text-xs text-gray-400">{h.address}</p>
                  {h.phone && <a href={`tel:${h.phone}`} className="mt-1 flex items-center gap-1 text-xs text-cyan-400 hover:text-cyan-300">📞 {h.phone}</a>}
                </div>
                <div className="ml-3 flex-shrink-0 text-right">
                  <span className="text-xs font-semibold text-emerald-400">{h.distance}</span>
                  <div className="mt-0.5 text-xs capitalize text-gray-500">{h.type}</div>
                </div>
              </div>
              <div className="mt-3 flex gap-2">
                <a href={`https://www.openstreetmap.org/?mlat=${h.lat}&mlon=${h.lon}&zoom=17`} target="_blank" rel="noopener noreferrer"
                  className="flex-1 rounded-lg border border-white/10 bg-white/5 py-1.5 text-center text-xs transition hover:border-cyan-400/30">View on Map</a>
                <a href={`https://www.google.com/maps/dir/?api=1&destination=${h.lat},${h.lon}`} target="_blank" rel="noopener noreferrer"
                  className="flex-1 rounded-lg gradient-bg py-1.5 text-center text-xs transition hover:opacity-90">Directions</a>
              </div>
            </motion.div>
          ))}
        </div>
      )}
      <p className="text-center text-xs text-gray-600">Map data from OpenStreetMap · Completely free · No API key needed</p>
    </div>
  );
}

---

