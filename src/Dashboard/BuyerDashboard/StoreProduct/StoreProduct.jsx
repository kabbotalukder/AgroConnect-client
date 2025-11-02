import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router";
import { toast } from "react-toastify";
import useAxiosSecure from "../../../Hooks/useAxiosSecure";
import { FaUserCircle, FaStar, FaBookmark, FaMapMarkerAlt } from "react-icons/fa";
import useAuth from "../../../Hooks/useAuth";

const StoreProduct = () => {
    const { user } = useAuth();
    const { storeId } = useParams();
    const [products, setProducts] = useState([]);
    const [cart, setCart] = useState([]);
    const [subscriptionCycle, setSubscriptionCycle] = useState([]);
    const axiosSecure = useAxiosSecure();

    // Fetch products
    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const res = await axiosSecure.get(`/product/by-store/${storeId}`);
                if (res.data.success) {
                    setProducts(res.data.products);
                } else {
                    toast.error("Failed to fetch products.");
                }
            } catch (err) {
                console.error(err);
                toast.error("An error occurred while fetching products.");
            }
        };
        fetchProducts();
    }, [storeId]);

    // Cart functions
    const addToCart = (product) => {
        const existing = cart.find((item) => item._id === product._id);
        if (existing) {
            setCart(
                cart.map((item) =>
                    item._id === product._id
                        ? { ...item, quantity: item.quantity + 1 }
                        : item
                )
            );
        } else {
            setCart([...cart, { ...product, quantity: 1 }]);
        }
    };

    const removeFromCart = (index) => {
        const newCart = [...cart];
        newCart.splice(index, 1);
        setCart(newCart);
    };

    const updateQuantity = (index, quantity) => {
        if (quantity < 1) return;
        const newCart = [...cart];
        newCart[index].quantity = quantity;
        setCart(newCart);
    };

    // Calculations
    const baseSubtotal = cart.reduce(
        (acc, item) => acc + item.productPrice * item.quantity,
        0
    );

    const cycleLength = subscriptionCycle.length || 1;
    const subtotal = baseSubtotal * cycleLength;
    const platformCharge = subtotal * 0.1;
    const deliveryCharge = 500;
    const total = subtotal + platformCharge + deliveryCharge;

    // Handle Subscribe
    const handleSubscribe = async () => {
        if (cart.length === 0) {
            toast.error("Your cart is empty!");
            return;
        }

        if (subscriptionCycle.length === 0) {
            toast.error("Please select at least one subscription day!");
            return;
        }

        const subscriptionData = {
            storeId,
            buyerEmail: user?.email,
            buyerName: user?.displayName,
            products: cart.map((item) => ({
                productId: item._id,
                name: item.productName,
                price: item.productPrice,
                quantity: item.quantity,
                subtotal: item.productPrice * item.quantity * cycleLength,
            })),
            subscriptionCycle,
            subtotal,
            platformCharge,
            deliveryCharge,
            total,
            received: false,
            status: false,
            delivary: 'order placed',
            date: new Date().toISOString(),
        };

        console.log(subscriptionData);

        try {
            const res = await axiosSecure.post("/subscriptions", subscriptionData);
            if (res.data.success) {
                toast.success("Subscription placed successfully!");
                setCart([]);
                setSubscriptionCycle([]);
            } else {
                toast.error("Failed to place subscription.");
            }
        } catch (err) {
            console.error(err);
            toast.error("An error occurred while placing the subscription.");
        }
    };

    return (
        <div className="p-8 flex flex-col lg:flex-row gap-8">
            {/* Left: Product Grid */}
            <div className="lg:w-3/5 grid grid-cols-1 sm:grid-cols-2 gap-6">
                {products.length === 0 ? (
                    <p className="text-center text-gray-500 col-span-2">
                        No products found for this store.
                    </p>
                ) : (
                    products.map((product) => (
                        <div
                            key={product._id}
                            className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-all duration-300"
                        >
                            {/* Image Section */}
                            <div className="relative h-48 sm:h-56">
                                <img
                                    src={product.coverPic || "https://via.placeholder.com/300"}
                                    alt={product.productName}
                                    className="w-full h-full object-cover"
                                />
                                <div className="absolute inset-0 bg-linear-to-t from-black to-transparent opacity-70"></div>
                                <div className="absolute bottom-0 left-0 right-0 p-3">
                                    <p className="text-white text-xl font-semibold truncate">
                                        {product.productName}
                                    </p>
                                </div>
                            </div>

                            {/* Product Details */}
                            <div className="p-4 flex flex-col space-y-4">
                                <div className="flex justify-between text-sm text-gray-700">
                                    <span>Price:</span>
                                    <span className="font-semibold">{product.productPrice} Tk</span>
                                </div>
                                <div className="flex justify-between text-sm text-gray-700">
                                    <span>Available:</span>
                                    <span className="font-semibold">{product.productQuantity} KG</span>
                                </div>
                                <div className="flex justify-between text-sm text-gray-700">
                                    <span>Sold:</span>
                                    <span className="font-semibold">{product.itemSold}</span>
                                </div>

                                <button
                                    onClick={() => addToCart(product)}
                                    className="w-full bg-emerald-500 hover:bg-emerald-600 text-white text-lg font-semibold py-2.5 rounded-lg shadow-sm transition-transform duration-200 hover:scale-[1.02] active:scale-100"
                                >
                                    Add to Cart
                                </button>
                            </div>
                        </div>
                    ))
                )}
            </div>

            {/* Right: Cart Section */}
            <div className="lg:w-2/5">
                <div className="bg-white rounded-lg shadow-sm p-4 sticky top-4">
                    <h2 className="text-xl font-bold mb-4">Cart</h2>

                    <div className="space-y-3 mb-4 max-h-[600px] overflow-y-auto">
                        {cart.length === 0 ? (
                            <p className="text-gray-500 text-center py-8">
                                Your cart is empty
                            </p>
                        ) : (
                            cart.map((item, index) => (
                                <div
                                    key={index}
                                    className="flex gap-3 p-3 bg-gray-50 rounded-lg"
                                >
                                    <img
                                        src={item.coverPic || "https://via.placeholder.com/60"}
                                        alt={item.productName}
                                        className="w-14 h-14 rounded object-cover"
                                    />
                                    <div className="flex-1">
                                        <div className="flex justify-between items-start mb-1">
                                            <h4 className="font-medium text-sm">
                                                {item.productName}
                                            </h4>
                                            <button
                                                onClick={() => removeFromCart(index)}
                                                className="text-gray-400 hover:text-gray-600"
                                            >
                                                ✕
                                            </button>
                                        </div>
                                        <p className="text-xs text-gray-600 mb-1">
                                            Unit: {item.quantity}
                                        </p>
                                        <div className="flex justify-between items-center">
                                            <span className="font-bold text-sm">
                                                {item.productPrice * item.quantity} Tk
                                            </span>
                                            <div className="flex items-center gap-2">
                                                <button
                                                    onClick={() => updateQuantity(index, item.quantity - 1)}
                                                    className="w-6 h-6 rounded bg-white border border-gray-300 flex items-center justify-center hover:bg-gray-100"
                                                >
                                                    −
                                                </button>
                                                <span className="text-sm w-4 text-center">
                                                    {item.quantity}
                                                </span>
                                                <button
                                                    onClick={() => updateQuantity(index, item.quantity + 1)}
                                                    className="w-6 h-6 rounded bg-white border border-gray-300 flex items-center justify-center hover:bg-gray-100"
                                                >
                                                    +
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))
                        )}
                    </div>

                    {/* Cart Summary */}
                    <div className="border-t border-dashed border-gray-300 pt-4 space-y-2">
                        <div className="flex justify-between text-sm">
                            <span>Subtotal:</span>
                            <span className="font-medium">{subtotal.toFixed(2)} Tk</span>
                        </div>

                        <div className="flex justify-between text-sm items-center">
                            <span>Subscription cycle:</span>
                            <div className="flex gap-1 flex-wrap">
                                {["Sat", "Sun", "Mon", "Tue", "Wed", "Thu", "Fri"].map((day) => {
                                    const isSelected = subscriptionCycle.includes(day);
                                    const toggleDay = () => {
                                        if (isSelected) {
                                            setSubscriptionCycle(subscriptionCycle.filter((d) => d !== day));
                                        } else {
                                            setSubscriptionCycle([...subscriptionCycle, day]);
                                        }
                                    };
                                    return (
                                        <button
                                            key={day}
                                            onClick={toggleDay}
                                            className={`px-2 py-1 text-xs rounded ${isSelected
                                                ? "bg-emerald-500 text-white"
                                                : "bg-gray-100 text-gray-600"
                                                }`}
                                        >
                                            {day}
                                        </button>
                                    );
                                })}
                            </div>
                        </div>

                        <div className="flex justify-between text-sm">
                            <span>Platform Charge:</span>
                            <span className="font-medium">{platformCharge.toFixed(2)} Tk</span>
                        </div>

                        <div className="flex justify-between text-sm">
                            <span>Delivery Charge:</span>
                            <span className="font-medium">{deliveryCharge} Tk</span>
                        </div>

                        <div className="flex justify-between text-base font-bold pt-2 border-t border-gray-200">
                            <span>Total:</span>
                            <span>{total.toFixed(2)} Tk</span>
                        </div>

                        {user ? (<>
                            <button
                                onClick={handleSubscribe}
                                disabled={cart.length === 0}
                                className="w-full bg-emerald-500 hover:bg-emerald-600 disabled:bg-gray-300 disabled:cursor-not-allowed text-white font-medium py-3 rounded-lg mt-3 transition-colors"
                            >
                                Subscribe
                            </button>

                        </>) : (<>
                        <Link className="w-full bg-emerald-500 hover:bg-emerald-600 disabled:bg-gray-300 disabled:cursor-not-allowed text-white font-medium py-3 rounded-lg mt- transition-colors px-10 " to={'/buyerLayout/login'}>Login to Subscribe</Link>
                        
                        </>)}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default StoreProduct;
