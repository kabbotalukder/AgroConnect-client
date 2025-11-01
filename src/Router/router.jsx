import { createBrowserRouter } from "react-router";
import WelcomeLayout from "../Layout/WelcomeLayout/WelcomeLayout";
import WelcomePage from "../Pages/WelcomePage/WelcomePage";
import FarmerLogin from "../Pages/FarmerLogin/FarmerLogin";
import FarmerRegister from "../Pages/FarmerRegister/FarmerRegister";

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
            }
        ]
    }
])