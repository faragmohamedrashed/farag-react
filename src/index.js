import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import { createBrowserRouter,  RouterProvider,} from "react-router";
import AllData from './Data/AllData';
import ScrollToTop from 'react-scroll-to-top';
import AllProperties from './Properties/AllProperties';

import AllDetails from './Details/AllDetails';
import AllProducts from './Products/AllProducts';
import AllSingleProduct from './SingleProduct/AllSingleProduct';
import AllShop from './Shop/AllShop';
import AllCart from './Cart/AllCart';

const router = createBrowserRouter([
  {
    path: "/",
    element : <App/>,
 }, 
 {
    path: "Properties",
    element : <AllProperties/>,
 },
 {
    path: "details",
    element : <AllDetails/>,
 },
 {
    path: "Contact",
    element : <AllContact/>,
 },
 {
    path: "Products",
    element : <AllProducts/>,
 },
 {
    path: "singleproduct/:id",
    element : <AllSingleProduct/>,
 },
 {
    path: "Shop",
    element : <AllShop/>,
 },
 {
    path: "Cart",
    element : <AllCart/>,
 },

]);

ReactDOM.createRoot(document.getElementById("root")).render(
  <AllData>
    <RouterProvider router={router} />
    <ScrollToTop smooth />
  </AllData>
);




