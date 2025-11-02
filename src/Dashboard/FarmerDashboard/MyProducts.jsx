import React, { useState, useEffect } from 'react';
import useAuth from '../../Hooks/useAuth';
import useAxiosSecure from '../../Hooks/useAxiosSecure';
import axios from 'axios';
import { toast } from 'react-toastify';

const MyProducts = () => {
    const { user } = useAuth();
    const axiosSecure = useAxiosSecure();
    const [products, setProducts] = useState([]);
    const [searchTerm, setSearchTerm] = useState("");

    const [modalOpen, setModalOpen] = useState(false);
    const [selectedProduct, setSelectedProduct] = useState(null);

    const [coverPic, setCoverPic] = useState(null);
    const [uploading, setUploading] = useState(false);

    // Fetch products
    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const productRes = await axiosSecure.get(`/product/by-email/${user.email}`);
                if (!productRes.data.success) {
                    toast.error("Product not found for this user");
                    return;
                }
                setProducts(productRes.data.products);
            } catch (err) {
                console.error(err);
                toast.error("Failed to fetch products");
            }
        };
        fetchProducts();
    }, [user.email]);

    const filteredProducts = products.filter(product =>
        product.productName.toLowerCase().includes(searchTerm.toLowerCase())
    );

    // Open modal for editing
    const handleEdit = (product) => {
        setSelectedProduct(product);
        setCoverPic(product.coverPic);
        setModalOpen(true);
    };

    const handleDelete = async (productId) => {
        const confirmDelete = window.confirm("Are you sure you want to delete this product?");
        if (!confirmDelete) return;

        try {
            const deleteRes = await axiosSecure.delete(`/product/${productId}`);
            if (deleteRes.data.success) {
                toast.success("Product deleted successfully");
                setProducts((prev) => prev.filter(p => p._id !== productId));
            } else {
                toast.error("Failed to delete product");
            }
        } catch (err) {
            console.error(err);
            toast.error("An error occurred while deleting the product");
        }
    };

    // Image upload
    const handleImageUpload = async (e) => {
        const image = e.target.files[0];
        if (!image) return;

        setUploading(true);
        const formData = new FormData();
        formData.append('file', image);
        formData.append('upload_preset', 'AgroConnect');
        formData.append('cloud_name', 'dmevu6h2h');

        try {
            const res = await axios.post(
                'https://api.cloudinary.com/v1_1/dmevu6h2h/image/upload',
                formData
            );
            setCoverPic(res.data.secure_url);
            toast.success('Image uploaded successfully!');
        } catch (err) {
            console.error(err);
            toast.error('Failed to upload image.');
        } finally {
            setUploading(false);
        }
    };

    // Form submit for update
    const handleUpdateSubmit = async (e) => {
        e.preventDefault();
        if (!selectedProduct) return;

        const formData = new FormData(e.target);
        const productData = {
            productName: formData.get('productName'),
            productPrice: formData.get('productPrice'),
            productQuantity: formData.get('productQuantity'),
            coverPic,
        };

        try {
            const res = await axiosSecure.patch(`/product/${selectedProduct._id}`, productData);
            if (res.data.success) {
                toast.success('Product updated successfully!');
                setProducts((prev) =>
                    prev.map((p) => (p._id === selectedProduct._id ? res.data.updatedProduct : p))
                );
                setModalOpen(false);
                setSelectedProduct(null);
                setCoverPic(null);
            } else {
                toast.error('Failed to update product');
            }
        } catch (err) {
            console.error(err);
            toast.error('Error updating product');
        }
    };

    // Product card component
    const ProductCard = ({ product }) => {
        return (
            <div className="w-full max-w-xs bg-white rounded-xl shadow-lg overflow-hidden transform transition-transform duration-300 ease-in-out">
                <div className="relative w-full aspect-[4/3] bg-gray-200">
                    <img src={product.coverPic} className="w-full h-full object-cover" />
                </div>
                <div className="p-4 pt-3">
                    <div className="flex justify-between items-center mb-1">
                        <h3 className="text-lg font-semibold text-gray-800 leading-tight">{product.productName}</h3>
                        <span className="text-xl font-extrabold text-gray-900 ml-4">{product.productPrice} BDT</span>
                    </div>
                    <div className="flex justify-between items-center text-sm text-gray-500 mb-4">
                        <p className="font-medium">Supply Unit: {product.productQuantity}</p>
                        <p>Total sold: <span className="font-semibold text-gray-600">{product.itemSold}</span></p>
                    </div>
                </div>
                <div className="flex p-4 pt-0 gap-3">
                    <button
                        className="flex-1 flex items-center justify-center bg-green-500 hover:bg-green-600 text-white font-bold py-3 px-4 rounded-lg"
                        onClick={() => handleEdit(product)}
                    >
                        Update
                    </button>
                    <button
                        className="flex-1 flex items-center justify-center bg-red-600 hover:bg-red-700 text-white font-bold py-3 px-4 rounded-lg"
                        onClick={() => handleDelete(product._id)}
                    >
                        Delete
                    </button>
                </div>
            </div>
        );
    };

    return (
        <div className="p-10">
            <h1 className="text-3xl font-bold mb-10">My Products</h1>
            {/* Search Input */}
            <div className="mb-6">
                <input
                    type="text"
                    placeholder="Search by product name..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full p-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none"
                />
            </div>

            <div className="grid grid-cols-4 gap-6">
                {filteredProducts.length === 0 ? <p>There are no products.</p>
                    : filteredProducts.map(product => <ProductCard key={product._id} product={product} />)
                }
            </div>

            {/* Modal */}
            {modalOpen && (
                <div className="fixed inset-0 bg-white/30 backdrop-blur-sm flex justify-center items-center z-50">
                    <div className="bg-white rounded-2xl w-full max-w-2xl p-8 relative shadow-lg">
                        <button
                            onClick={() => setModalOpen(false)}
                            className="absolute top-3 right-3 text-gray-500 hover:text-gray-700 font-bold text-xl"
                        >
                            ×
                        </button>
                        <h2 className="text-3xl font-bold text-center mb-4 text-[#1A8748]">Update Product</h2>
                        <form onSubmit={handleUpdateSubmit} className="space-y-5">
                            <div>
                                <label className="label font-semibold">Product Name</label>
                                <input
                                    name="productName"
                                    defaultValue={selectedProduct?.productName}
                                    type="text"
                                    required
                                    className="input input-bordered w-full"
                                />
                            </div>
                            <div>
                                <label className="label font-semibold">Product Price (BDT)</label>
                                <input
                                    name="productPrice"
                                    defaultValue={selectedProduct?.productPrice}
                                    type="number"
                                    required
                                    className="input input-bordered w-full"
                                />
                            </div>
                            <div>
                                <label className="label font-semibold">Product Quantity (KG)</label>
                                <input
                                    name="productQuantity"
                                    defaultValue={selectedProduct?.productQuantity}
                                    type="number"
                                    required
                                    className="input input-bordered w-full"
                                />
                            </div>
                            <div>
                                <label className="label font-semibold">Product Image</label>
                                <input
                                    type="file"
                                    onChange={handleImageUpload}
                                    className="file-input file-input-bordered w-full"
                                    accept="image/*"
                                />
                                {uploading && <p className="text-sm text-blue-500 mt-1">Uploading image...</p>}
                                {coverPic && !uploading && (
                                    <img src={coverPic} alt="Preview" className="mt-2 w-32 h-32 object-cover rounded-md" />
                                )}
                            </div>
                            <div className="text-center pt-4">
                                <button
                                    type="submit"
                                    disabled={uploading}
                                    className={`btn bg-[#1A8748] hover:bg-[#14733c] text-white w-full ${uploading ? 'opacity-50 cursor-not-allowed' : ''}`}
                                >
                                    {uploading ? 'Uploading...' : 'Update Product'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default MyProducts;
