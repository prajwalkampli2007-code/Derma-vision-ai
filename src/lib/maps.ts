import { Hospital } from "@/types/index";

export type { Hospital };

function calcDistance(lat1: number, lon1: number, lat2: number, lon2: number): string {
  const R = 6371;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a = Math.sin(dLat / 2) ** 2 + Math.cos((lat1 * Math.PI) / 180) * Math.cos((lat2 * Math.PI) / 180) * Math.sin(dLon / 2) ** 2;
  const km = R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return km < 1 ? `${Math.round(km * 1000)}m` : `${km.toFixed(1)}km`;
}

function parseDistanceKm(distance: string): number {
  if (distance.endsWith("m")) return parseFloat(distance) / 1000;
  return parseFloat(distance.replace("km", ""));
}

export async function getUserLocation(): Promise<{ lat: number; lon: number } | null> {
  return new Promise((resolve) => {
    if (typeof navigator === "undefined" || !navigator.geolocation) { resolve(null); return; }
    const timer = setTimeout(() => resolve(null), 8000);
    navigator.geolocation.getCurrentPosition(
      (pos) => { clearTimeout(timer); resolve({ lat: pos.coords.latitude, lon: pos.coords.longitude }); },
      () => { clearTimeout(timer); resolve(null); },
      { timeout: 7000, maximumAge: 300000 }
    );
  });
}

export async function geocodeLocation(place: string): Promise<{ lat: number; lon: number } | null> {
  try {
    const res = await fetch(
      `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(place)}&limit=1`,
      { headers: { "User-Agent": "DermaVisionAI/1.0" } }
    );
    const data = await res.json();
    if (data.length > 0) return { lat: parseFloat(data[0].lat), lon: parseFloat(data[0].lon) };
    return null;
  } catch { return null; }
}

export async function getNearbyHospitals(lat: number, lon: number): Promise<Hospital[]> {
  try {
    const radius = 5000;
    const queryStr = `[out:json][timeout:12];(node["amenity"="hospital"](around:${radius},${lat},${lon});node["amenity"="clinic"](around:${radius},${lat},${lon});node["amenity"="doctors"](around:${radius},${lat},${lon});way["amenity"="hospital"](around:${radius},${lat},${lon}););out body;>;out skel qt;`;
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 13000);
    const res = await fetch("https://overpass-api.de/api/interpreter", {
      method: "POST", body: queryStr,
      headers: { "Content-Type": "text/plain" },
      signal: controller.signal,
    });
    clearTimeout(timeout);
    if (!res.ok) throw new Error("Overpass API error");
    const data = await res.json();
    return data.elements
      .filter((el: { tags?: { name?: string } }) => el.tags?.name)
      .map((el: { id: number; tags: Record<string, string>; lat?: number; lon?: number }) => ({
        id: String(el.id),
        name: el.tags.name,
        address: [el.tags["addr:street"], el.tags["addr:city"]].filter(Boolean).join(", ") || "Address not listed",
        lat: el.lat ?? lat,
        lon: el.lon ?? lon,
        distance: calcDistance(lat, lon, el.lat ?? lat, el.lon ?? lon),
        phone: el.tags.phone || el.tags["contact:phone"] || "",
        type: el.tags.amenity || el.tags.healthcare || "hospital",
      }))
      .sort((a: Hospital, b: Hospital) => parseDistanceKm(a.distance) - parseDistanceKm(b.distance))
      .slice(0, 10);
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Unknown";
    console.error("Hospital fetch failed:", message);
    return [];
  }
}
