import { Circle, MapContainer, Marker, Polyline, Popup, TileLayer } from 'react-leaflet';
import L from 'leaflet';

const riderIcon = new L.Icon({
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
  iconAnchor: [12, 41],
});

const driverIcon = new L.DivIcon({
  className: 'custom-driver-icon',
  html: '<div style="background:#14b8a6;border:3px solid #ecfeff;width:18px;height:18px;border-radius:9999px;box-shadow:0 0 0 8px rgba(20,184,166,.18)"></div>',
  iconSize: [18, 18],
  iconAnchor: [9, 9],
});

function MapView({ center, drivers = [], riderLocation, radiusMeters = 20, highlightedRoute }) {
  return (
    <div className="h-[360px] overflow-hidden rounded-[28px] border border-white/10 bg-slate-900/60 shadow-panel">
      <MapContainer center={center} zoom={13} scrollWheelZoom className="z-0">
        <TileLayer
          attribution="&copy; OpenStreetMap contributors"
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {riderLocation && (
          <>
            <Marker position={riderLocation} icon={riderIcon}>
              <Popup>Your current pickup point</Popup>
            </Marker>
            <Circle
              center={riderLocation}
              radius={radiusMeters}
              pathOptions={{ color: '#3b82f6', fillColor: '#3b82f6', fillOpacity: 0.08 }}
            />
          </>
        )}

        {highlightedRoute?.length ? (
          <Polyline positions={highlightedRoute} pathOptions={{ color: '#38bdf8', weight: 5, opacity: 0.85 }} />
        ) : null}

        {drivers.map((driver) => (
          <Marker key={driver.id} position={driver.liveLocation || driver.location} icon={driverIcon}>
            <Popup>
              <div className="space-y-1">
                <p className="font-semibold">{driver.name}</p>
                <p className="text-xs text-slate-500">{driver.vehicle}</p>
                <p className="text-xs text-slate-500">{driver.pickupDistanceText || driver.distanceText} away</p>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
}

export default MapView;
