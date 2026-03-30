import React, { useEffect, useCallback, memo, useRef } from 'react';
import { YMaps, Map, Placemark, ZoomControl, GeolocationControl } from '@pbe/react-yandex-maps';

const mapContainerStyle = {
    width: '100%',
    height: '600px',
    borderRadius: '28px',
    boxShadow: "0 8px 20px rgba(0,0,0,0.05)",
    overflow: 'hidden'
};

const initialCenter = [53.902284, 27.561831];

// Цвета для разных типов вакансий
const typeColors = {
    VACANCY: '249af3',    // синий
    INTERNSHIP: '10b981', // зелёный
    EVENT: 'f97316',      // оранжевый
    MENTORSHIP: '8b5cf6'  // фиолетовый
};

const getMarkerIcon = (color: string) => 
    `data:image/svg+xml,%3Csvg width='48' height='60' viewBox='0 0 48 60' 
      xmlns='http://www.w3.org/2000/svg'%3E
      %3Cpath d='M24 0C12.954 0 4 8.954 4 20c0 15 20 40 20 40s20-25 20-40C44 8.954 35.046 0 24 0zm0 30
      c-5.523 0-10-4.477-10-10s4.477-10 10-10 10 4.477 10 10-4.477 10-10 10z' 
      fill='%23${color}'/%3E
      %3Ccircle cx='24' cy='20' r='5' fill='%23fff'/%3E
      %3C/svg%3E`;

interface MapMarker {
    id: number;
    lat: number;
    lng: number;
    title: string;
    description: string;
    salary?: number;
    workFormat: string;
    city: string;
    exactAddress: string;
    deadline?: string;
    imageUrl?: string;
    type: string;
}

interface MapVacanciesProps {
    markers: MapMarker[];
}

const MapVacancies = memo(({ markers = [] }: MapVacanciesProps) => {
    const mapRef = useRef<any>(null);
    const apiKey = import.meta.env.VITE_YANDEX_MAPS_API_KEY;

    const handleApiLoad = useCallback((ymaps: any) => {
        console.log('Yandex Maps API loaded');
        tryAutoSetBounds(ymaps);
    }, []);

    const tryAutoSetBounds = useCallback((ymaps: any) => {
        if (!mapRef.current || !markers.length) return;

        const validMarkers = markers.filter(m => 
            typeof m?.lat === 'number' && 
            typeof m?.lng === 'number'
        );

        if (validMarkers.length === 0) return;

        const points = validMarkers.map(m => [m.lat, m.lng]);

        try {
            const bounds = ymaps.util.bounds.fromPoints(points);
            if (validMarkers.length === 1) {
                mapRef.current.setCenter(points[0], 15);
            } else {
                mapRef.current.setBounds(bounds, {
                    checkZoomRange: true,
                    zoomMargin: 50
                });
            }
        } catch (error) {
            console.error('Bounds calculation error:', error);
            mapRef.current.setCenter(initialCenter, 10);
        }
    }, [markers]);

    useEffect(() => {
        if (window.ymaps) {
            tryAutoSetBounds(window.ymaps);
        }
    }, [tryAutoSetBounds, markers]);

    if (!apiKey) {
        return (
            <div style={{ 
                color: 'red', 
                padding: '20px',
                textAlign: 'center',
                backgroundColor: '#ffe6e6',
                borderRadius: '8px',
                margin: '20px'
            }}>
                Ошибка: Добавьте Яндекс.Карты API ключ в .env файл как VITE_YANDEX_MAPS_API_KEY
            </div>
        );
    }

    return (
        <YMaps query={{ apikey: apiKey }}>
            <Map
                defaultState={{ center: initialCenter, zoom: 10 }}
                style={mapContainerStyle}
                instanceRef={mapRef}
                onLoad={handleApiLoad}
                options={{
                    autoFitToViewport: 'always',
                    suppressMapOpenBlock: true,
                    yandexMapDisablePoiInteractivity: true
                }}
            >
                <ZoomControl options={{ 
                    float: 'right',
                    position: { right: 20, top: 150 }
                }} />
                
                <GeolocationControl options={{ 
                    float: 'left',
                    position: { left: 20, top: 150 }
                }} />

                {markers.map((marker) => {
                    const markerColor = typeColors[marker.type as keyof typeof typeColors] || '249af3';
                    const formatDate = (dateStr?: string) => {
                        if (!dateStr) return '';
                        const date = new Date(dateStr);
                        return date.toLocaleDateString('ru-RU', {
                            day: 'numeric',
                            month: 'long',
                            year: 'numeric'
                        });
                    };
                    const deadlineText = marker.deadline ? `Дедлайн: ${formatDate(marker.deadline)}` : '';

                    return (
                        <Placemark
                            key={marker.id}
                            geometry={[marker.lat, marker.lng]}
                            properties={{
                                balloonContentBody: `
                                <div style="
                                    max-width: 320px;
                                    background: white;
                                    border-radius: 20px;
                                    overflow: hidden;
                                    font-family: 'Segoe UI', 'Roboto', sans-serif;
                                    box-shadow: 0 4px 12px rgba(0,0,0,0.1);
                                ">
                                    ${marker.imageUrl ? `
                                        <img src="${marker.imageUrl}" 
                                             style="width:100%; height:140px; object-fit:cover;" 
                                             alt="${marker.title}" />
                                    ` : ''}
                                    <div style="padding: 16px;">
                                        <h3 style="margin:0 0 8px; font-size:1.1rem; color:#0f172a;">${marker.title}</h3>
                                        <p style="margin:0 0 12px; font-size:0.85rem; color:#334155; line-height:1.4;">
                                            ${marker.description?.slice(0, 100) || ''}${marker.description?.length > 100 ? '…' : ''}
                                        </p>
                                        <div style="margin-bottom: 8px;">
                                            <span style="background:#f1f5f9; padding:4px 8px; border-radius:20px; font-size:0.75rem;">
                                                ${marker.workFormat}
                                            </span>
                                            ${marker.salary ? `
                                                <span style="background:#d1fae5; color:#065f46; padding:4px 8px; border-radius:20px; font-size:0.75rem; margin-left:6px;">
                                                    ${marker.salary.toLocaleString()} ₽
                                                </span>
                                            ` : ''}
                                        </div>
                                        <div style="font-size:0.8rem; color:#475569; margin-bottom:12px;">
                                            📍 ${marker.city}, ${marker.exactAddress}
                                        </div>
                                        ${deadlineText ? `
                                            <div style="font-size:0.75rem; color:#f97316; margin-bottom:12px;">
                                                ⏰ ${deadlineText}
                                            </div>
                                        ` : ''}
                                        <a href="https://yandex.ru/maps/?rtext=~${marker.lat},${marker.lng}" 
                                           target="_blank"
                                           rel="noopener noreferrer"
                                           style="display:block; text-align:center; background:#249af3; color:white; text-decoration:none; padding:8px; border-radius:40px; font-size:0.8rem;">
                                            Проложить маршрут
                                        </a>
                                    </div>
                                </div>`
                            }}
                            options={{
                                iconLayout: 'default#image',
                                iconImageHref: getMarkerIcon(markerColor),
                                iconImageSize: [48, 60],
                                iconImageOffset: [-24, -60],
                                balloonMaxWidth: 350,
                                balloonOffset: [0, -60],
                                balloonAutoPan: true
                            }}
                            modules={['geoObject.addon.balloon']}
                        />
                    );
                })}
            </Map>
        </YMaps>
    );
});

export default MapVacancies;