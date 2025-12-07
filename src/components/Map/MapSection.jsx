import React from 'react';
import { MapContainer, TileLayer, CircleMarker, Tooltip, ZoomControl, useMapEvents } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';

const ZoomAwareMarkers = ({ geoJson }) => {
    const [zoom, setZoom] = React.useState(11.5);
    const map = useMapEvents({
        zoomend: () => {
            setZoom(map.getZoom());
        },
    });

    const getRadius = (currentZoom) => {
        return currentZoom >= 13 ? 5 : 1.5;
    };

    return (
        <>
            {geoJson.features.map((feature, idx) => {
                const coords = feature.geometry.coordinates;
                const position = [coords[1], coords[0]];
                const name = feature.properties?.['상호명'] || feature.properties?.name || feature.properties?.bizesNm || 'Cafe';

                return (
                    <CircleMarker
                        key={idx}
                        center={position}
                        radius={getRadius(zoom)}
                        pathOptions={{
                            fillColor: '#60A5FA',
                            color: '#2563EB',
                            weight: 1,
                            opacity: 0.6,
                            fillOpacity: 0.6
                        }}
                    >
                        <Tooltip direction="top" offset={[0, -2]} opacity={1} className="custom-tooltip">
                            <div className="p-1">
                                <strong className="block text-slate-800 text-sm">카페명 : {name}</strong>
                            </div>
                        </Tooltip>
                    </CircleMarker>
                );
            })}
        </>
    );
};

const MapSection = ({ geoJson }) => {
    // Center of Seoul
    const center = [37.5365, 126.9980];
    const [theme, setTheme] = React.useState('dark'); // 'dark' or 'light'

    return (
        <div className="bg-slate-800 rounded-xl border border-slate-700 shadow-lg overflow-hidden h-[850px] relative z-0">
            {/* Note: In a real app we might want to dynamically calculate bounds */}
            <MapContainer
                center={center}
                zoom={11.5}
                style={{ height: '100%', width: '100%' }}
                zoomControl={false}
                preferCanvas={true}
            >
                <ZoomControl position="bottomright" />
                <TileLayer
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
                    url={theme === 'dark'
                        ? "https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
                        : "https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png"}
                />
                <ZoomAwareMarkers geoJson={geoJson} />
            </MapContainer>

            <div className="absolute top-4 right-4 z-[1000] flex flex-col items-end space-y-2">
                <div className="bg-slate-900/90 backdrop-blur px-4 py-2 rounded-lg border border-slate-700">
                    <div className="flex items-center space-x-2">
                        <div className="w-3 h-3 rounded-full bg-blue-400"></div>
                        <span className="text-white text-sm font-medium">카페 위치</span>
                    </div>
                </div>
                <button
                    onClick={() => setTheme(prev => prev === 'dark' ? 'light' : 'dark')}
                    className="bg-slate-900/90 backdrop-blur px-4 py-2 rounded-lg border border-slate-700 text-white text-sm font-medium hover:bg-slate-800 transition-colors"
                >
                    {theme === 'dark' ? '☀️ 라이트 모드' : '🌙 다크 모드'}
                </button>
            </div>
        </div>
    );
};

export default MapSection;
