import React, { useEffect, useState } from 'react';
import useAxiosSecure from '../../Hooks/useAxiosSecure';

const AllSubscriptions = () => {
  const axiosSecure = useAxiosSecure();
  const [subscriptions, setSubscriptions] = useState([]);

  useEffect(() => {
    const fetchSubscriptions = async () => {
      try {
        const res = await axiosSecure.get('/purchase');
        setSubscriptions(res.data);
      } catch (error) {
        console.error('Error fetching subscriptions:', error);
      }
    };

    fetchSubscriptions();
  }, [axiosSecure]);

  return (
    <div className="p-6">
      <h2 className="text-2xl font-semibold mb-4 text-[#1A8748]">
        All Subscriptions
      </h2>

      <div className="overflow-x-auto">
        <table className="table w-full">
          <thead className="bg-[#1A8748] text-white">
            <tr>
              <th>#</th>
              <th>Buyer Name</th>
              <th>Email</th>
              <th>Total</th>
              <th>Status</th>
              <th>Delivery</th>
              <th>Date</th>
            </tr>
          </thead>
          <tbody>
            {subscriptions.map((sub, index) => (
              <tr key={sub._id} className="hover">
                <td>{index + 1}</td>
                <td>{sub.buyerName}</td>
                <td>{sub.buyerEmail}</td>
                <td>{sub.total} BDT</td>
                <td>
                  {sub.status ? (
                    <span className="badge badge-success text-white">Paid</span>
                  ) : (
                    <span className="badge badge-warning text-white">Pending</span>
                  )}
                </td>
                <td>{sub.delivary}</td>
                <td>{new Date(sub.date).toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AllSubscriptions;
