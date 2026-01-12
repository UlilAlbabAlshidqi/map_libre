import { useEffect, useRef } from "react";
import maplibregl from "maplibre-gl";
import "maplibre-gl/dist/maplibre-gl.css";

function Map() {
  const mapContainer = useRef(null);
  const map = useRef(null);

  useEffect(() => {
    if (map.current) return; // hanya initialize map sekali

    const apiKey = import.meta.env.VITE_MAPTILER_API_KEY;

    map.current = new maplibregl.Map({
      container: mapContainer.current,
      style: `https://api.maptiler.com/maps/base-v4/style.json?key=${apiKey}`,
      center: [106.8456, -6.2088], // Jakarta coordinates
      zoom: 12,
    });

    // Tambahkan navigation control
    map.current.addControl(new maplibregl.NavigationControl(), "top-right");
  }, []);

  return <div ref={mapContainer} style={{ width: "100%", height: "100vh" }} />;
}

export default Map;
