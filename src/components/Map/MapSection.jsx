import React from 'react';
import { MapContainer, TileLayer, CircleMarker, Popup, ZoomControl } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';

const MapSection = ({ geoJson }) => {
    // Center of Seoul
    const center = [37.5665, 126.9780];

    return (
        <div className="bg-slate-800 rounded-xl border border-slate-700 shadow-lg overflow-hidden h-[600px] relative z-0">
            {/* Note: In a real app we might want to dynamically calculate bounds */}
            <MapContainer
                center={center}
                zoom={11}
                style={{ height: '100%', width: '100%' }}
                zoomControl={false}
                preferCanvas={true}
            >
                <ZoomControl position="bottomright" />
                <TileLayer
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
                    url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
                />

                {geoJson.features.map((feature, idx) => {
                    const coords = feature.geometry.coordinates;
                    // GeoJSON is [lng, lat], Leaflet wants [lat, lng]
                    const position = [coords[1], coords[0]];
                    const name = feature.properties?.['상호명'] || feature.properties?.name || feature.properties?.bizesNm || 'Cafe';

                    return (
                        <CircleMarker
                            key={idx}
                            center={position}
                            radius={3}
                            pathOptions={{
                                fillColor: '#60A5FA',
                                color: '#2563EB',
                                weight: 1,
                                opacity: 0.8,
                                fillOpacity: 0.6
                            }}
                        >
                            <Popup className="custom-popup">
                                <div className="p-1">
                                    <strong className="block text-slate-800 text-sm mb-1">카페명 : {name}</strong>
                                    {/* Add more properties here if available */}
                                </div>
                            </Popup>
                        </CircleMarker>
                    );
                })}
            </MapContainer>

            <div className="absolute top-4 right-4 z-[1000] bg-slate-900/90 backdrop-blur px-4 py-2 rounded-lg border border-slate-700">
                <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 rounded-full bg-blue-400"></div>
                    <span className="text-white text-sm font-medium">카페 위치</span>
                </div>
            </div>
        </div>
    );
};

export default MapSection;
