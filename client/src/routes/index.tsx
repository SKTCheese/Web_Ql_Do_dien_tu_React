import React from "react";
import Home from "../pages/Home";
import BlogIndex from "../pages/Blog";
import ContactIndex from "../pages/Contact";
import WishList from "../pages/WishList";
import ProductDetails from "../pages/ProductDetails";
import ProductByCategory from "../pages/ProductByCategory";
import CheckoutPage from "../pages/Checkout";
import DashboardAdmin from "../pages/admin/DashboardAdmin";
import Categories from "../pages/admin/Categories";
import Products from "../pages/admin/Products";
import Orders from "../pages/admin/Orders";
import UserProfile from "../pages/user/Profile";
import UserOrders from "../pages/user/Orders";
import SettingUser from "../pages/user/Setting";
import PageNotFound from "../pages/NotFound";

import { ProtectedRoute, AdminProtectedRoute, CartProtectedRoute } from "../components/shop";
import { BrowserRouter as Router, Switch, Route } from "react-router-dom";

/* Routing All page will be here */
const Routes: React.FC = (props) => {
  return (
    <Router>
      <Switch>
        {/* Shop & Public Routes */}
        <Route exact path="/" component={Home} />
        <Route exact path="/wish-list" component={WishList} />
        <Route exact path="/products/:id" component={ProductDetails} />
        <Route exact path="/blog" component={BlogIndex} />
        <Route exact path="/contact-us" component={ContactIndex} />
        <Route
          exact
          path="/products/category/:catId"
          component={ProductByCategory}
        />
        <CartProtectedRoute
          exact={true}
          path="/checkout"
          component={CheckoutPage}
        />
        {/* Shop & Public Routes End */}

        {/* Admin Routes */}
        <AdminProtectedRoute
          exact={true}
          path="/admin/dashboard"
          component={DashboardAdmin}
        />
        <AdminProtectedRoute
          exact={true}
          path="/admin/dashboard/categories"
          component={Categories}
        />
        <AdminProtectedRoute
          exact={true}
          path="/admin/dashboard/products"
          component={Products}
        />
        <AdminProtectedRoute
          exact={true}
          path="/admin/dashboard/orders"
          component={Orders}
        />
        {/* Admin Routes End */}

        {/* User Dashboard */}
        <ProtectedRoute
          exact={true}
          path="/user/profile"
          component={UserProfile}
        />
        <ProtectedRoute
          exact={true}
          path="/user/orders"
          component={UserOrders}
        />
        <ProtectedRoute
          exact={true}
          path="/user/setting"
          component={SettingUser}
        />
        {/* User Dashboard End */}

        {/* 404 Page */}
        <Route component={PageNotFound} />
      </Switch>
    </Router>
  );
};

export default Routes;

