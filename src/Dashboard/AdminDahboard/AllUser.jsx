import React, { useEffect, useState } from 'react';
import useAxiosSecure from '../../Hooks/useAxiosSecure';

const AllUser = () => {
  const axiosSecure = useAxiosSecure();
  const [farmers, setFarmers] = useState([]);

  useEffect(() => {
    const fetchFarmers = async () => {
      try {
        const res = await axiosSecure.get('/farmer');
        setFarmers(res.data);
      } catch (error) {
        console.error('Error fetching farmers:', error);
      }
    };

    fetchFarmers();
  }, [axiosSecure]);

  return (
    <div className="p-6">
      <h2 className="text-2xl font-semibold mb-4 text-[#1A8748]">All Farmers</h2>

      <div className="overflow-x-auto">
        <table className="table w-full">
          <thead className="bg-[#1A8748] text-white">
            <tr>
              <th>#</th>
              <th>Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Location</th>
            </tr>
          </thead>
          <tbody>
            {farmers.map((farmer, index) => (
              <tr key={farmer._id} className="hover">
                <td>{index + 1}</td>
                <td>{farmer.name}</td>
                <td>{farmer.email}</td>
                <td>{farmer.phone || 'N/A'}</td>
                <td>
                  {farmer.location
                    ? `Lat: ${farmer.location.lat}, Lng: ${farmer.location.lng}`
                    : 'N/A'}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AllUser;
