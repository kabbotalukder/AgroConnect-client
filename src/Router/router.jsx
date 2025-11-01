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
                component: Profile,
            },

            // farmer routes
            {
                path: 'myStore',
                element: <FarmerRoute>
                    <MyStore></MyStore>
                </FarmerRoute>
            }
        ]

    }
])