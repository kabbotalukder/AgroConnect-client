import React, { useEffect, useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';

// fix for marker icons not showing
import 'leaflet/dist/leaflet.css';
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
    iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.3/dist/images/marker-icon-2x.png',
    iconUrl: 'https://unpkg.com/leaflet@1.9.3/dist/images/marker-icon.png',
    shadowUrl: 'https://unpkg.com/leaflet@1.9.3/dist/images/marker-shadow.png',
});

const OurHeadquater = () => {
    const [outlets, setOutlets] = useState([]);

    // Here have to fetch the data from the backend
    // useEffect(() => {
    //     fetch('/outletData.json')
    //         .then(res => res.json())
    //         .then(data => setOutlets(data))
    //         .catch(err => console.error("Error fetching outlet data:", err));
    // }, []);

    return (
        <div className="container mx-auto py-12">
            <h2 className="text-3xl md:text-5xl font-bold mb-6 text-center">Our <span className='text-[#07A698]'>Headquarters</span></h2>

            <MapContainer
                center={[23.6850, 90.3563]} // center on Bangladesh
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
                        position={[outlet.latitude, outlet.longitude]}
                    >
                        <Popup>
                            <div>
                                <h4 className="font-bold">{outlet.region} HQ</h4>
                                <p>{outlet.district} - {outlet.city}</p>
                                <p>Status: {outlet.status}</p>
                                <a
                                    href={outlet.flowchart}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-blue-600 underline"
                                >
                                    View Flowchart
                                </a>
                            </div>
                        </Popup>
                    </Marker>
                ))}
            </MapContainer>
        </div>
    );
};

export default OurHeadquater;