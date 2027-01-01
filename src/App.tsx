import { BrowserRouter } from 'react-router-dom';
import { ScrollToTop } from './components/layout/ScrollToTop';
import { AuthProvider } from './reducers/AuthProvider';
import { CartProvider } from './reducers/CartProvider';
import { GlobalConfigProvider } from './reducers/GlobalConfigProvider';
import { UserProvider } from './reducers/UserProvider';
import { WishlistProvider } from './reducers/WishlistProvider';
import { AppRoutes } from './routes/AppRoutes';
import './App.css';

export function App() {
  return (
    <GlobalConfigProvider>
      <AuthProvider>
        <UserProvider>
          <CartProvider>
            <WishlistProvider>
              <BrowserRouter>
                <ScrollToTop />
                <div className="noire-app-root">
                  <AppRoutes />
                </div>
              </BrowserRouter>
            </WishlistProvider>
          </CartProvider>
        </UserProvider>
      </AuthProvider>
    </GlobalConfigProvider>
  );
}

export default App;
