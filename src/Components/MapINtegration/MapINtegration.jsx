import React, { useEffect, useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import useAxiosSecure from '../../Hooks/useAxiosSecure';
import 'leaflet/dist/leaflet.css';

// Fix default marker icons
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
    iconRetinaUrl:
        'https://unpkg.com/leaflet@1.9.3/dist/images/marker-icon-2x.png',
    iconUrl: 'https://unpkg.com/leaflet@1.9.3/dist/images/marker-icon.png',
    shadowUrl: 'https://unpkg.com/leaflet@1.9.3/dist/images/marker-shadow.png',
});

const OurHeadquater = () => {
    const [outlets, setOutlets] = useState([]);
    const axiosSecure = useAxiosSecure();

    useEffect(() => {
        axiosSecure.get('/location')
            .then(res => setOutlets(res.data))
            .catch(err => console.error("Error fetching location data:", err));
    }, []);

    return (
        <div className="container mx-auto py-12">
            <h2 className="text-3xl md:text-5xl font-bold mb-6 text-center">
                All Farmer and Buyers
            </h2>

            <MapContainer
                center={[23.6850, 90.3563]}
                zoom={7}
                scrollWheelZoom={true}
                className="w-full h-[600px] rounded-3xl shadow-lg"
            >
                <TileLayer
                    attribution='&copy; <a href="https://osm.org/copyright">OpenStreetMap</a>'
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />

                {outlets.map((outlet, index) => (
                    <Marker
                        key={index}
                        position={[outlet.lat, outlet.lng]}
                        icon={new L.Icon({
                            iconUrl:
                                'https://unpkg.com/leaflet@1.9.3/dist/images/marker-icon.png',
                            iconRetinaUrl:
                                'https://unpkg.com/leaflet@1.9.3/dist/images/marker-icon-2x.png',
                            shadowUrl:
                                'https://unpkg.com/leaflet@1.9.3/dist/images/marker-shadow.png',
                            iconSize: [25, 41],
                            iconAnchor: [12, 41],
                            popupAnchor: [1, -34],
                            shadowSize: [41, 41]
                        })}
                    >
                        <Popup>
                            <div>
                                <p>User ID: {outlet.userId}</p>
                                <p>Added At: {new Date(outlet.createdAt).toLocaleString()}</p>
                            </div>
                        </Popup>
                    </Marker>
                ))}
            </MapContainer>
        </div>
    );
};

export default OurHeadquater;
