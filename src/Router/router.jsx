import { createBrowserRouter } from "react-router";
import WelcomeLayout from "../Layout/WelcomeLayout/WelcomeLayout";
import WelcomePage from "../Pages/WelcomePage/WelcomePage";
import FarmerLogin from "../Pages/FarmerLogin/FarmerLogin";
import FarmerRegister from "../Pages/FarmerRegister/FarmerRegister";
import ForbiddenPage from "../Components/ForbiddenPage/ForbiddenPage";
import PrivateRoute from "../Routes/PrivateRoute";
import DashboardLayout from "../Layout/DashboardLayout/DashboardLayout";
import DashboardHome from "../Pages/DashboardHome/DashboardHome";
import Profile from "../Components/Profile/Profile";
import FarmerRoute from "../Routes/FarmerRoute";
import MyStore from "../Dashboard/FarmerDashboard/MyStore";
import MyProdcuts from "../Dashboard/FarmerDashboard/MyProducts";
import AddProduct from "../Dashboard/FarmerDashboard/AddProduct";
import MyProducts from "../Dashboard/FarmerDashboard/MyProducts";
import MyOrders from "../Dashboard/FarmerDashboard/MyOrders";
import ProfileEdit from "../Components/Profile/ProfileEdit";
import AllProducts from "../Dashboard/BuyerDashboard/AllProducts";
import RootLayout from "../Layout/RootLayout/RootLayout";
import BuyerLogin from "../Pages/BuyerLogin/BuyerLogin";
import BuyerRegister from "../Pages/BuyerRegister/BuyerRegister";
import StoreProduct from "../Dashboard/BuyerDashboard/StoreProduct/StoreProduct";
import BuyerRoute from "../Routes/BuyerRoute";
import Subscriptions from "../Dashboard/BuyerDashboard/Subscriptions";
import AdminLogin from "../Pages/AdminLogin/AdminLogin";
import AllUser from "../Dashboard/AdminDahboard/AllUser";
import AdminRoute from "../Routes/AdminRoute";
import AllBuyer from "../Dashboard/AdminDahboard/AllBuyer";
import AllSubscriptions from "../Dashboard/AdminDahboard/AllSubscriptions";
import ShowMap from "../Dashboard/AdminDahboard/ShowMap";

export const router = createBrowserRouter([
    {
        path: '/',
        Component: WelcomeLayout,
        children: [
            {
                index: true,
                Component: WelcomePage,
            },
            {
                path: 'farmerLogin',
                Component: FarmerLogin,
            },
            {
                path: 'farmerRegister',
                Component: FarmerRegister,
            },
            {
                path: 'forbidden',
                Component: ForbiddenPage
            },
        ]
    },
    {
        path: '/dashboard',
        element: <PrivateRoute>
            <DashboardLayout></DashboardLayout>
        </PrivateRoute>,
        children: [
            {
                index: true,
                Component: DashboardHome,
            },
            {
                path: 'profile',
                Component: Profile,
            },
            {
                path: 'updateProfile',
                Component: ProfileEdit,
            },

            // farmer routes
            {
                path: 'myStore',
                element: <FarmerRoute>
                    <MyStore></MyStore>
                </FarmerRoute>
            },
            {
                path: 'myProducts',
                element: <FarmerRoute>
                    <MyProducts></MyProducts>
                </FarmerRoute>
            },
            {
                path: 'addProduct',
                element: <FarmerRoute>
                    <AddProduct></AddProduct>
                </FarmerRoute>
            },
            {
                path: 'myOrders',
                element: <FarmerRoute>
                    <MyOrders></MyOrders>
                </FarmerRoute>
            },

            // Buyer dashboard
            {
                path: 'mySubscriptions',
                element: <BuyerRoute>
                    <Subscriptions></Subscriptions>
                </BuyerRoute>
            },


            // admin layout
            {
                path: 'allFarmer',
                element: <AdminRoute>
                    <AllUser></AllUser>
                </AdminRoute>
            },
            {
                path: 'allBuyer',
                element: <AdminRoute>
                    <AllBuyer></AllBuyer>
                </AdminRoute>
            },
            {
                path: 'allSubscriptions',
                element: <AdminRoute>
                    <AllSubscriptions></AllSubscriptions>
                </AdminRoute>
            },
            {
                path: 'location',
                element: <AdminRoute>
                    <ShowMap></ShowMap>
                </AdminRoute>
            }
        ]

    },
    {
        path: '/buyerLayout',
        Component: RootLayout,
        children: [
            {
                path: 'allStores',
                Component: AllProducts,
            },
            {
                path: 'login',
                Component: BuyerLogin
            },
            {
                path: 'register',
                Component: BuyerRegister,
            },
            {
                path: 'store/:storeId',
                element: <StoreProduct></StoreProduct>
            }
        ]
    },

    // admin login
    {
        path: '/admin',
        element: 
            <AdminLogin></AdminLogin>
    }

])