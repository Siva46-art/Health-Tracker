import React, { useEffect, useRef } from 'react';
import { MapContainer, TileLayer, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import 'leaflet.heat';

const HeatLayer = ({ points }) => {
  const map = useMap();

  useEffect(() => {
    if (!map || !points.length) return;

    const heatLayer = L.heatLayer(points, {
      radius: 25,
      blur: 15,
      maxZoom: 17,
      gradient: {
        0.4: 'blue',
        0.6: 'cyan',
        0.7: 'lime',
        0.8: 'yellow',
        1.0: 'red'
      }
    }).addTo(map);

    return () => {
      map.removeLayer(heatLayer);
    };
  }, [map, points]);

  return null;
};

// New component to handle map movement
const MapController = ({ center }) => {
  const map = useMap();
  useEffect(() => {
    if (center) {
      map.flyTo(center, 12, {
        duration: 2.5
      });
    }
  }, [center, map]);
  return null;
};

const Heatmap = ({ reports, center }) => {
  const demoPoints = [
    [13.0827, 80.2707, 1], // Chennai
    [11.0168, 76.9558, 1], // Coimbatore
    [9.9252, 78.1198, 1],  // Madurai
    [10.7905, 78.7047, 1], // Trichy
    [12.9165, 79.1325, 1], // Vellore
  ];

  const pointsToUse = reports.length > 0 
    ? reports.map(r => [r.latitude, r.longitude, 1]) 
    : demoPoints;

  return (
    <div className="heatmap-container rounded-2xl overflow-hidden border border-slate-800">
        <MapContainer 
          center={center || [11.1271, 78.6569]} 
          zoom={6} 
          style={{ height: '100%', width: '100%' }}
          scrollWheelZoom={true}
        >
          <TileLayer
            attribution='&copy; OpenStreetMap'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          <MapController center={center} />
          <HeatLayer points={pointsToUse} />
        </MapContainer>
    </div>
  );
};

export default Heatmap;
