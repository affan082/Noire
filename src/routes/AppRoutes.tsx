import { Route, Routes } from 'react-router-dom';
import { About } from '../pages/About/About';
import { AccountDashboard } from '../pages/Account/AccountDashboard';
import { Addresses } from '../pages/Account/Addresses';
import { OrderDetails } from '../pages/Account/OrderDetails';
import { Orders } from '../pages/Account/Orders';
import { Profile } from '../pages/Account/Profile';
import { ForgotPassword } from '../pages/Auth/ForgotPassword';
import { Login } from '../pages/Auth/Login';
import { Register } from '../pages/Auth/Register';
import { ResetPassword } from '../pages/Auth/ResetPassword';
import { Cart } from '../pages/Cart/Cart';
import { CategoryListing } from '../pages/Category/CategoryListing';
import { Checkout } from '../pages/Checkout/Checkout';
import { Contact } from '../pages/Contact/Contact';
import { FAQ } from '../pages/FAQ/FAQ';
import { Home } from '../pages/Home/Home';
import { Men } from '../pages/Men/Men';
import { NotFound } from '../pages/NotFound/NotFound';
import { PrivacyPolicy } from '../pages/Policies/PrivacyPolicy';
import { ReturnsPolicy } from '../pages/Policies/ReturnsPolicy';
import { ShippingPolicy } from '../pages/Policies/ShippingPolicy';
import { Terms } from '../pages/Policies/Terms';
import { ProductDetails } from '../pages/ProductDetails/ProductDetails';
import { Search } from '../pages/Search/Search';
import { SizeGuide } from '../pages/SizeGuide/SizeGuide';
import { Wishlist } from '../pages/Wishlist/Wishlist';
import { Women } from '../pages/Women/Women';
import { ProtectedRoute } from '../reducers/ProtectedRoute';
import { AdminRoutes } from './AdminRoutes';
import { routePaths } from './routeConfig';

export const AppRoutes = () => (
  <Routes>
    <Route path={routePaths.home} element={<Home />} />
    <Route path={routePaths.men} element={<Men />} />
    <Route path={routePaths.women} element={<Women />} />
    <Route
      path={routePaths.accessories}
      element={<CategoryListing presetDepartment="accessories" />}
    />
    <Route path={routePaths.shop} element={<CategoryListing titleOverride="Shop All" />} />
    <Route path="/shop/:department" element={<CategoryListing />} />
    <Route path="/shop/:department/:category" element={<CategoryListing />} />
    <Route path="/shop/:department/:category/:subcategory" element={<CategoryListing />} />
    <Route
      path={routePaths.newArrivals}
      element={<CategoryListing collection="new-arrivals" titleOverride="New Arrivals" />}
    />
    <Route
      path={routePaths.bestSellers}
      element={<CategoryListing collection="best-sellers" titleOverride="Best Sellers" />}
    />
    <Route
      path={routePaths.sale}
      element={<CategoryListing collection="sale" titleOverride="Seasonal Sale" />}
    />

    <Route path={routePaths.productDetails} element={<ProductDetails />} />
    <Route path={routePaths.search} element={<Search />} />
    <Route path={routePaths.wishlist} element={<Wishlist />} />
    <Route path={routePaths.cart} element={<Cart />} />
    <Route path={routePaths.checkout} element={<Checkout />} />

    <Route path={routePaths.login} element={<Login />} />
    <Route path={routePaths.register} element={<Register />} />
    <Route path={routePaths.forgotPassword} element={<ForgotPassword />} />
    <Route path={routePaths.resetPassword} element={<ResetPassword />} />

    <Route
      path={routePaths.account}
      element={
        <ProtectedRoute>
          <AccountDashboard />
        </ProtectedRoute>
      }
    />
    <Route
      path={routePaths.accountProfile}
      element={
        <ProtectedRoute>
          <Profile />
        </ProtectedRoute>
      }
    />
    <Route
      path={routePaths.accountAddresses}
      element={
        <ProtectedRoute>
          <Addresses />
        </ProtectedRoute>
      }
    />
    <Route
      path={routePaths.accountOrders}
      element={
        <ProtectedRoute>
          <Orders />
        </ProtectedRoute>
      }
    />
    <Route
      path={routePaths.accountOrderDetails}
      element={
        <ProtectedRoute>
          <OrderDetails />
        </ProtectedRoute>
      }
    />

    <Route
      path={routePaths.admin}
      element={
        <ProtectedRoute requireAdmin>
          <AdminRoutes />
        </ProtectedRoute>
      }
    />

    <Route path={routePaths.about} element={<About />} />
    <Route path={routePaths.contact} element={<Contact />} />
    <Route path={routePaths.faq} element={<FAQ />} />
    <Route path={routePaths.sizeGuide} element={<SizeGuide />} />
    <Route path={routePaths.shippingPolicy} element={<ShippingPolicy />} />
    <Route path={routePaths.returnsPolicy} element={<ReturnsPolicy />} />
    <Route path={routePaths.privacyPolicy} element={<PrivacyPolicy />} />
    <Route path={routePaths.terms} element={<Terms />} />

    <Route path="*" element={<NotFound />} />
  </Routes>
);
