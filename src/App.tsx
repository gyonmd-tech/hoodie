import React, { Suspense, lazy, useEffect } from "react";
import {
  BrowserRouter,
  Navigate,
  Route,
  Routes,
  useLocation,
  useParams,
} from "react-router-dom";
import { CommerceProvider } from "./store/CommerceContext";
import { StoreLayout } from "./layouts/StoreLayout";
import { AdminLayout } from "./layouts/AdminLayout";
import { PageLoading, SiteErrorBoundary } from "./components/AppStates";

const HomePage = lazy(() => import("./pages/HomePage"));
const ShopPage = lazy(() => import("./pages/ShopPage"));
const ProductPage = lazy(() => import("./pages/ProductPage"));
const ComparePage = lazy(() => import("./pages/ComparePage"));
const CartPage = lazy(() => import("./pages/CartPage"));
const CheckoutPage = lazy(() => import("./pages/CheckoutPage"));
const ConfirmationPage = lazy(() =>
  import("./pages/CheckoutPage").then((m) => ({ default: m.ConfirmationPage })),
);
const LookbooksPage = lazy(() =>
  import("./pages/EditorialPages").then((m) => ({ default: m.LookbooksPage })),
);
const LookbookDetailPage = lazy(() =>
  import("./pages/EditorialPages").then((m) => ({
    default: m.LookbookDetailPage,
  })),
);
const JournalPage = lazy(() =>
  import("./pages/EditorialPages").then((m) => ({ default: m.JournalPage })),
);
const JournalDetailPage = lazy(() =>
  import("./pages/EditorialPages").then((m) => ({
    default: m.JournalDetailPage,
  })),
);
const AboutPage = lazy(() =>
  import("./pages/EditorialPages").then((m) => ({ default: m.AboutPage })),
);
const InfoPage = lazy(() =>
  import("./pages/InfoPages").then((m) => ({ default: m.InfoPage })),
);
const FaqPage = lazy(() =>
  import("./pages/InfoPages").then((m) => ({ default: m.FaqPage })),
);
const SizeGuidePage = lazy(() =>
  import("./pages/InfoPages").then((m) => ({ default: m.SizeGuidePage })),
);
const ContactPage = lazy(() =>
  import("./pages/InfoPages").then((m) => ({ default: m.ContactPage })),
);
const NotFoundPage = lazy(() =>
  import("./pages/InfoPages").then((m) => ({ default: m.NotFoundPage })),
);
const LoginPage = lazy(() =>
  import("./pages/CustomerPages").then((m) => ({ default: m.LoginPage })),
);
const AccountPage = lazy(() =>
  import("./pages/CustomerPages").then((m) => ({ default: m.AccountPage })),
);
const OrdersPage = lazy(() =>
  import("./pages/CustomerPages").then((m) => ({ default: m.OrdersPage })),
);
const OrderDetailPage = lazy(() =>
  import("./pages/CustomerPages").then((m) => ({ default: m.OrderDetailPage })),
);
const WishlistPage = lazy(() =>
  import("./pages/CustomerPages").then((m) => ({ default: m.WishlistPage })),
);
const ReturnsPage = lazy(() =>
  import("./pages/CustomerPages").then((m) => ({ default: m.ReturnsPage })),
);
const ProfilePage = lazy(() =>
  import("./pages/CustomerPages").then((m) => ({ default: m.ProfilePage })),
);
const AdminPages = {
  login: lazy(() =>
    import("./pages/AdminPages").then((m) => ({ default: m.AdminLoginPage })),
  ),
  overview: lazy(() =>
    import("./pages/AdminPages").then((m) => ({
      default: m.AdminOverviewPage,
    })),
  ),
  products: lazy(() =>
    import("./pages/AdminPages").then((m) => ({
      default: m.AdminProductsPage,
    })),
  ),
  inventory: lazy(() =>
    import("./pages/AdminPages").then((m) => ({
      default: m.AdminInventoryPage,
    })),
  ),
  orders: lazy(() =>
    import("./pages/AdminPages").then((m) => ({ default: m.AdminOrdersPage })),
  ),
  customers: lazy(() =>
    import("./pages/AdminPages").then((m) => ({
      default: m.AdminCustomersPage,
    })),
  ),
  content: lazy(() =>
    import("./pages/AdminPages").then((m) => ({ default: m.AdminContentPage })),
  ),
  analytics: lazy(() =>
    import("./pages/AdminPages").then((m) => ({
      default: m.AdminAnalyticsPage,
    })),
  ),
  activity: lazy(() =>
    import("./pages/AdminPages").then((m) => ({
      default: m.AdminActivityPage,
    })),
  ),
  settings: lazy(() =>
    import("./pages/AdminPages").then((m) => ({
      default: m.AdminSettingsPage,
    })),
  ),
};

function CollectionRoute() {
  const { slug } = useParams();
  return <ShopPage collectionSlug={slug} />;
}
function CustomerGuard({ children }: { children: React.ReactNode }) {
  return localStorage.getItem("hoodie-customer-session") ? (
    children
  ) : (
    <Navigate to="/account/login" replace />
  );
}
function AdminGuard() {
  return localStorage.getItem("hoodie-admin-session") ? (
    <AdminLayout />
  ) : (
    <Navigate to="/admin/login" replace />
  );
}

function Metadata() {
  const { pathname } = useLocation();
  useEffect(() => {
    const segment =
      pathname.split("/").filter(Boolean).pop()?.replaceAll("-", " ") ||
      "Street uniforms";
    const title = segment.replace(/\b\w/g, (letter) => letter.toUpperCase());
    document.title = `${title} — HOODIE`;
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute(
        "content",
        "Hoodie Supply Co. — heavyweight street uniforms documented through fit, material, care, and movement.",
      );
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <SiteErrorBoundary>
      <CommerceProvider>
        <BrowserRouter>
          <Metadata />
          <Suspense fallback={<PageLoading />}>
            <Routes>
              <Route element={<StoreLayout />}>
                <Route index element={<HomePage />} />
                <Route path="shop" element={<ShopPage />} />
                <Route
                  path="collections"
                  element={<Navigate to="/shop" replace />}
                />
                <Route path="collections/:slug" element={<CollectionRoute />} />
                <Route path="products/:slug" element={<ProductPage />} />
                <Route path="compare" element={<ComparePage />} />
                <Route path="cart" element={<CartPage />} />
                <Route path="lookbook" element={<LookbooksPage />} />
                <Route path="lookbook/:slug" element={<LookbookDetailPage />} />
                <Route path="journal" element={<JournalPage />} />
                <Route path="journal/:slug" element={<JournalDetailPage />} />
                <Route path="about" element={<AboutPage />} />
                <Route path="faq" element={<FaqPage />} />
                <Route path="size-guide" element={<SizeGuidePage />} />
                <Route path="contact" element={<ContactPage />} />
                {[
                  "shipping",
                  "returns",
                  "privacy",
                  "terms",
                  "accessibility",
                  "sustainability",
                ].map((path) => (
                  <Route key={path} path={path} element={<InfoPage />} />
                ))}
                <Route path="account/login" element={<LoginPage />} />
                <Route
                  path="account"
                  element={
                    <CustomerGuard>
                      <AccountPage />
                    </CustomerGuard>
                  }
                />
                <Route
                  path="account/orders"
                  element={
                    <CustomerGuard>
                      <OrdersPage />
                    </CustomerGuard>
                  }
                />
                <Route
                  path="account/orders/:id"
                  element={
                    <CustomerGuard>
                      <OrderDetailPage />
                    </CustomerGuard>
                  }
                />
                <Route
                  path="account/wishlist"
                  element={
                    <CustomerGuard>
                      <WishlistPage />
                    </CustomerGuard>
                  }
                />
                <Route
                  path="account/returns"
                  element={
                    <CustomerGuard>
                      <ReturnsPage />
                    </CustomerGuard>
                  }
                />
                <Route
                  path="account/profile"
                  element={
                    <CustomerGuard>
                      <ProfilePage />
                    </CustomerGuard>
                  }
                />
                <Route path="404" element={<NotFoundPage />} />
                <Route path="*" element={<NotFoundPage />} />
              </Route>
              <Route path="checkout" element={<CheckoutPage />} />
              <Route path="checkout/confirmed" element={<ConfirmationPage />} />
              <Route path="admin/login" element={<AdminPages.login />} />
              <Route path="admin" element={<AdminGuard />}>
                <Route index element={<AdminPages.overview />} />
                <Route path="products" element={<AdminPages.products />} />
                <Route path="inventory" element={<AdminPages.inventory />} />
                <Route path="orders" element={<AdminPages.orders />} />
                <Route path="customers" element={<AdminPages.customers />} />
                <Route path="content" element={<AdminPages.content />} />
                <Route path="analytics" element={<AdminPages.analytics />} />
                <Route path="activity" element={<AdminPages.activity />} />
                <Route path="settings" element={<AdminPages.settings />} />
              </Route>
            </Routes>
          </Suspense>
        </BrowserRouter>
      </CommerceProvider>
    </SiteErrorBoundary>
  );
}
