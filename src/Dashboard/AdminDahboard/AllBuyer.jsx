import React, { useEffect, useState } from 'react';
import useAxiosSecure from '../../Hooks/useAxiosSecure';

const AllBuyer = () => {
  const axiosSecure = useAxiosSecure();
  const [farmers, setFarmers] = useState([]);

  useEffect(() => {
    const fetchFarmers = async () => {
      try {
        const res = await axiosSecure.get('/buyer');
        setFarmers(res.data);
      } catch (error) {
        console.error('Error fetching farmers:', error);
      }
    };

    fetchFarmers();
  }, [axiosSecure]);

  return (
    <div className="p-6">
      <h2 className="text-2xl font-semibold mb-4 text-[#1A8748]">All Buyers</h2>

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
                <td>{farmer.location || 'N/A'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AllBuyer;
