import React, { forwardRef, useImperativeHandle, useRef } from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

// Fix for default markers in react-leaflet
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: require('leaflet/dist/images/marker-icon-2x.png'),
  iconUrl: require('leaflet/dist/images/marker-icon.png'),
  shadowUrl: require('leaflet/dist/images/marker-shadow.png'),
});

interface MapProps {
  center?: [number, number];
  zoom?: number;
  className?: string;
}

export interface MapRef {
  centerMap: () => void;
}

const Map = forwardRef<MapRef, MapProps>(({
  center = [30.00175, 31.4607778],
  zoom = 15,
  className = "map-container"
}, ref) => {
  const mapRef = useRef<L.Map>(null);

  useImperativeHandle(ref, () => ({
    centerMap: () => {
      if (mapRef.current) {
        mapRef.current.setView(center, zoom);
      }
    }
  }));

  return (
    <div className={className}>
      <MapContainer
        ref={mapRef}
        center={center}
        zoom={zoom}
        scrollWheelZoom={false}
        style={{ height: '100%', width: '100%', borderRadius: '8px' }}
        className="map-leaflet"
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <Marker position={center}>
          <Popup>
            <div style={{ textAlign: 'center' }}>
              <strong>EPIC Glass & Aluminum</strong><br />
              New Cairo, 5th settlement<br />
              El Narges B 19, 4th floor
            </div>
          </Popup>
        </Marker>
      </MapContainer>
    </div>
  );
});

export default Map;
