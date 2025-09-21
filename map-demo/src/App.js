import React, { useState, useEffect } from "react";
import { MapContainer, TileLayer, Marker, Polygon, useMap } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

// City data
const cityPoints = [
  { id: 1, name: "Delhi", coords: [28.7041, 77.1025], population: "19M", description: "Delhi, the capital of India, has a rich history dating back centuries." },
  { id: 2, name: "Bangalore", coords: [12.9716, 77.5946], population: "12M", description: "Bangalore is the tech hub of India, famous for its gardens and pleasant climate." },
  { id: 3, name: "Mumbai", coords: [19.076, 72.8777], population: "20M", description: "Mumbai, the financial capital of India, is known for Bollywood and bustling streets." },
  { id: 4, name: "Chennai", coords: [13.0827, 80.2707], population: "10M", description: "Chennai is famous for its temples, beaches, and classical music culture." },
  { id: 5, name: "Hyderabad", coords: [17.385, 78.4867], population: "10M", description: "Hyderabad is known for its historical sites and biryani." }
];

// Create polygons around cities
function createCityPolygon(center, size = 0.5) {
  const [lat, lng] = center;
  return [
    [lat + size, lng - size],
    [lat + size, lng + size],
    [lat - size, lng + size],
    [lat - size, lng - size]
  ];
}

const cityPolygons = cityPoints.map(city => ({
  ...city,
  coords: createCityPolygon(city.coords)
}));

// Marker icon
const bouncingIcon = new L.Icon({
  iconUrl: "https://cdn-icons-png.flaticon.com/512/684/684908.png",
  iconSize: [40, 40],
  iconAnchor: [20, 40]
});

// Fit bounds helper
function FitBounds({ coords }) {
  const map = useMap();
  useEffect(() => {
    if (coords.length) {
      const bounds = L.latLngBounds(coords);
      map.fitBounds(bounds, { padding: [50, 50] });
    }
  }, [coords, map]);
  return null;
}

export default function App() {
  // Map 1
  const [hoveredCity, setHoveredCity] = useState(null);
  const [selectedCity, setSelectedCity] = useState(null);

  // Map 2
  const [hoveredPolygon, setHoveredPolygon] = useState(null);
  const [selectedPolygon, setSelectedPolygon] = useState(null);

  const allCoords = cityPoints.map(c => c.coords);

  return (
    <>
      <style>{`
        html, body, #root { height: 100%; margin: 0; }
        .container { display: flex; height: 100vh; font-family: Arial; }
        .map-section { flex: 1; position: relative; }
        .leaflet-container { width: 100%; height: 100%; }

        .info-card {
          position: absolute;
          background: rgba(255,255,255,0.95);
          box-shadow: 0 4px 15px rgba(0,0,0,0.2);
          padding: 12px 16px;
          border-radius: 8px;
          max-width: 250px;
          pointer-events: none;
          transition: opacity 0.2s ease;
          opacity: 0;
          font-size: 13px;
          line-height: 1.4;
          z-index: 1000;
        }

        .info-card.visible { opacity: 1; pointer-events: auto; }

        .info-card h3 { margin: 0 0 4px 0; font-size: 14px; }
        .info-card p { margin: 2px 0; }
        .close-btn { float: right; cursor: pointer; font-weight: bold; }
      `}</style>

      <div className="container">
        {/* Map 1: Markers */}
        <div className="map-section">
          <MapContainer className="leaflet-container" bounds={allCoords}>
            <FitBounds coords={allCoords} />
            <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" attribution="&copy; OpenStreetMap contributors" />
            {cityPoints.map(city => (
              <Marker
                key={city.id}
                position={city.coords}
                icon={bouncingIcon}
                eventHandlers={{
                  click: () => setSelectedCity(city),
                  mouseover: () => setHoveredCity(city),
                  mouseout: () => setHoveredCity(null)
                }}
              />
            ))}
          </MapContainer>

          {/* Hover info */}
          {hoveredCity && !selectedCity && (
            <div className="info-card visible" style={{ top: '20px', left: '20px' }}>
              <h3>{hoveredCity.name}</h3>
              <p><strong>Population:</strong> {hoveredCity.population}</p>
              <p>{hoveredCity.description}</p>
            </div>
          )}

          {/* Click info */}
          {selectedCity && (
            <div className="info-card visible" style={{ top: '20px', left: '20px' }}>
              <span className="close-btn" onClick={() => setSelectedCity(null)}>×</span>
              <h3>{selectedCity.name}</h3>
              <p><strong>Population:</strong> {selectedCity.population}</p>
              <p>{selectedCity.description}</p>
            </div>
          )}
        </div>

        {/* Map 2: Polygons */}
        <div className="map-section">
          <MapContainer className="leaflet-container" bounds={allCoords}>
            <FitBounds coords={allCoords} />
            <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" attribution="&copy; OpenStreetMap contributors" />
            {cityPolygons.map(poly => (
              <Polygon
                key={poly.id}
                positions={poly.coords}
                pathOptions={{ color: "blue", fillColor: "deepskyblue", fillOpacity: 0.4, weight: 2, interactive: true }}
                eventHandlers={{
                  mouseover: e => { e.target.setStyle({ fillOpacity: 0.6, weight: 4 }); setHoveredPolygon(poly); },
                  mouseout: e => { e.target.setStyle({ fillOpacity: 0.4, weight: 2 }); setHoveredPolygon(null); },
                  click: () => setSelectedPolygon(poly)
                }}
              />
            ))}
          </MapContainer>

          {/* Hover info */}
          {hoveredPolygon && !selectedPolygon && (
            <div className="info-card visible" style={{ top: '20px', left: '20px' }}>
              <h3>{hoveredPolygon.name}</h3>
              <p><strong>Population:</strong> {hoveredPolygon.population}</p>
              <p>{hoveredPolygon.description}</p>
            </div>
          )}

          {/* Click info */}
          {selectedPolygon && (
            <div className="info-card visible" style={{ top: '20px', left: '20px' }}>
              <span className="close-btn" onClick={() => setSelectedPolygon(null)}>×</span>
              <h3>{selectedPolygon.name}</h3>
              <p><strong>Population:</strong> {selectedPolygon.population}</p>
              <p>{selectedPolygon.description}</p>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
