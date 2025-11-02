import React, { useState, useEffect } from 'react';
import useAuth from '../../Hooks/useAuth';
import useAxiosSecure from '../../Hooks/useAxiosSecure';
import axios from 'axios';
import { toast } from 'react-toastify';

const MyOrders = () => {
    const { user } = useAuth();
    const [stores, setStores] = useState([]);
    const [ storeId, setStoreId ] = useState('');
    const [ storeName, setStoreName ] = useState('');
    const [ ownerName, setOwnerName ] = useState('');
    const axiosSecure = useAxiosSecure();
    const [orders, setOrders] = useState([]);

    useEffect(() => {
        const fetchStores = async () => {
            try {
                const storesRes = await axiosSecure.get(`/store`);
                setStores(storesRes.data);

            } catch (err) {
                console.error(err);
                toast.error("Failed to get stores");
            }
        };
        fetchStores();
    }, []);

    useEffect(() => {
        const userStore = stores.find((store) => store.ownerEmail === user.email);
        if (userStore) {
            setStoreId(userStore._id);
            setStoreName(userStore.storeName);
            setOwnerName(userStore.ownerName);
        }
    }, [stores, user.email]);
    

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const ordersRes = await axiosSecure.get(`/purchase/${storeId}`);
                setOrders(ordersRes.data.orders);
            } catch (err) {
                // console.error(err);
                // toast.error("Failed to fetch orders");
            }
        };
        fetchProducts();
    }, [storeId]);


    return (
        <div className='p-10'>
            <h1 className="text-3xl font-bold mb-10">My Orders</h1>
            {
                orders.map((order) => (
                    <div className="border p-4 rounded-lg shadow-md mb-4">
                        {/* Calculate and display time since order */}
                        {order.date && (
                            <div className="text-right text-sm text-gray-500">
                                {(() => {
                                    const orderDate = new Date(order.date);
                                    const now = new Date();
                                    const diffInMs = now - orderDate;
                                    const diffInMinutes = Math.floor(diffInMs / (1000 * 60));
                                    const diffInHours = Math.floor(diffInMinutes / 60);
                                    const diffInDays = Math.floor(diffInHours / 24);

                                    if (diffInDays > 0) {
                                        return `${diffInDays} day(s) ago`;
                                    } else if (diffInHours > 0) {
                                        return `${diffInHours} hour(s) ago`;
                                    } else {
                                        return `${diffInMinutes} minute(s) ago`;
                                    }
                                })()}
                            </div>
                        )}
                        <p className="font-bold">Date: {order.date}</p>
                        <p>Buyer Name: {order.buyerName}</p>
                        <p>Buyer Email: {order.buyerEmail}</p>
                        <br />
                        {/* Display Products */}
                        {order.products && order.products.length > 0 && (
                            <div>
                                <p>Products:</p>
                                <ul className="list-disc list-inside">
                                    {order.products.map((product, index) => (
                                        <li key={index}>
                                            {`${product.name} - ${product.quantity}kg - ${product.price} BDT`}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        )}
                        <br />
                        <p>Subtotal: ${order.subtotal}</p>
                        <p>Platform Charge: ${order.platformCharge}</p>
                        <p>Delivery Charge: ${order.deliveryCharge}</p>
                        <p className="font-bold">Total: ${order.total}</p>
                        {/* Display Buyer Subscription Cycle */}
                        {order.buyersubscriptionCycle && order.buyersubscriptionCycle.length > 0 && (
                            <div>
                                <p>Buyer Subscription Cycle:</p>
                                <ul className="list-disc list-inside">
                                    {order.buyersubscriptionCycle.map((cycle, index) => (
                                        <li key={index}>
                                            {`Cycle: ${cycle.cycleName}, Duration: ${cycle.duration}`}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        )}
                        {/* Display Subscription Cycle */}
                        {order.subscriptionCycle && order.subscriptionCycle.length > 0 && (
                            <div className='flex gap-3'>
                                <p>Subscription Cycle:</p>
                                <div className="flex flex-wrap gap-2">
                                    {order.subscriptionCycle.map((cycle, index) => (
                                        <span key={index} className="px-3 py-1 bg-gray-200 text-gray-700 rounded-full text-sm">
                                            {cycle}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        )}

                        <div className="flex justify-end space-x-4 mt-4">
                            <button className="btn text-white bg-green-500 hover:bg-green-600">Accept</button>
                            <button className="btn text-white bg-red-600 hover:bg-red-700">Reject</button>
                        </div>
                    </div>
                ))
            }
        </div>
    );
};

export default MyOrders;