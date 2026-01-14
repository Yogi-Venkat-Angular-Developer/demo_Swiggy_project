import { createBrowserRouter } from "react-router-dom";
import { Layout } from "../Components/LayOut/Layout";
import { Body } from "../Components/Hero/Body";
import { About } from "../Components/Hero/About";
import { Contact } from "../Components/Hero/Contact";
import { FoodItems } from "../Components/Hero/FoodItems";
import { FoodItem } from "../Components/Hero/FoodItem";
export const appRouting = createBrowserRouter([
    {
        path: '/',
        element: <Layout />,
        children: [
            {
                path: 'home',
                element: <Body />
            },
            {
                path: 'about',
                element : <About />
            },
            {
                path: 'contact',
                element :<Contact />
            },
            {
                path: 'foodItems',
                element : <FoodItems />
            },
            {
                path: 'FoodItem/:id',
                element : <FoodItem />
            }
        ]
    }
])