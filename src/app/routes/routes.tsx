import { RouteObject } from "react-router";
import RootLayout from "../../layouts/RootLayout";
import MainLayout from "../../layouts/MainLayout";
import HomePage from "../../pages/Home/HomePage";
import OrdersPage from "../../pages/OrdersPage";
import CheckoutPage from "../../pages/CheckoutPage";

export const routes: RouteObject[] = [
    {
        path: "/",
        element: <RootLayout />,
        children: [
            { 
                element: <MainLayout />,
                children: [
                    {index: true, element: <HomePage />},
                    {path: "orders", element: <OrdersPage />}
                ]
            },

            {
                children: [
                    {path: "checkout", element: <CheckoutPage /> }
                ]
            }
        ],
    }
];

