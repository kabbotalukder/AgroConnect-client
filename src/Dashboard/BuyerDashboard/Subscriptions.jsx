import React, { useState, useEffect } from 'react';
import useAuth from '../../Hooks/useAuth';
import useAxiosSecure from '../../Hooks/useAxiosSecure';
import axios from 'axios';
import { toast } from 'react-toastify';

const Subscriptions = () => {
    const { user } = useAuth();
    const axiosSecure = useAxiosSecure();
    const [subscriptions, setSubscriptions] = useState([]);

    // useEffect(() => {
    //     const userStore = stores.find((store) => store.ownerEmail === user.email);
    //     if (userStore) {
    //         setStoreId(userStore._id);
    //         setStoreName(userStore.storeName);
    //         setOwnerName(userStore.ownerName);
    //     }
    // }, [stores, user.email]);

    useEffect(() => {
        const fetchSubscription = async () => {
            try {
                console.log(user.displayName);
                const subscriptionsRes = await axiosSecure.get(`/purchase/${user.displayName}`);
                setSubscriptions(subscriptionsRes.data); 
            } catch (err) {
                // ...
            }
        };
        fetchSubscription();
    }, [user.displayName]);

    console.log(subscriptions);


    return (
        <div className='p-10'>
            
        </div>
    );
};

export default Subscriptions;