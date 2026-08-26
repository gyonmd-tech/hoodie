import React, { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { NavLink, Outlet, useLocation, useNavigate } from "react-router-dom";
import {
  Activity,
  ArrowLeft,
  BarChart3,
  Boxes,
  FileText,
  LayoutDashboard,
  LogOut,
  Menu,
  Package,
  Settings,
  ShoppingBag,
  Users,
  X,
} from "lucide-react";

const links = [
  ["/admin", "Overview", LayoutDashboard, true],
  ["/admin/products", "Products", Package],
  ["/admin/inventory", "Inventory", Boxes],
  ["/admin/orders", "Orders", ShoppingBag],
  ["/admin/customers", "Customers", Users],
  ["/admin/content", "Editorial", FileText],
  ["/admin/analytics", "Analytics", BarChart3],
  ["/admin/activity", "Activity", Activity],
  ["/admin/settings", "Settings", Settings],
] as const;

export function AdminLayout() {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const reduceMotion = useReducedMotion();
  return (
    <div className="min-h-screen bg-[#eeeae4] text-black lg:grid lg:grid-cols-[250px_1fr]">
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-[280px] flex-col border-r border-black bg-black p-5 text-white transition-transform lg:sticky lg:top-0 lg:h-screen lg:w-auto ${open ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}`}
      >
        <div className="flex items-center justify-between border-b border-white/20 pb-5">
          <div>
            <p className="font-display-xl text-2xl font-black uppercase">
              Hoodie / Ops
            </p>
            <p className="font-label-caps text-[8px] uppercase tracking-[.25em] text-white/45">
              Collection control
            </p>
          </div>
          <button
            onClick={() => setOpen(false)}
            aria-label="Close navigation"
            className="lg:hidden"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
        <nav className="mt-6 flex-1 space-y-1">
          {links.map(([to, label, Icon, end]) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-3 font-label-caps text-[10px] font-bold uppercase tracking-wider ${isActive ? "bg-white text-black" : "text-white/55 hover:bg-white/10 hover:text-white"}`
              }
            >
              <Icon className="h-4 w-4" />
              {label}
            </NavLink>
          ))}
        </nav>
        <div className="space-y-4 border-t border-white/20 pt-5">
          <NavLink
            to="/"
            className="flex items-center gap-2 font-label-caps text-[9px] uppercase text-white/50"
          >
            <ArrowLeft className="h-4 w-4" /> Storefront
          </NavLink>
          <button
            onClick={() => {
              localStorage.removeItem("hoodie-admin-session");
              navigate("/admin/login");
            }}
            className="flex items-center gap-2 font-label-caps text-[9px] uppercase text-white/40 hover:text-white"
          >
            <LogOut className="h-4 w-4" /> Sign out
          </button>
        </div>
      </aside>
      <main className="min-w-0">
        <header className="sticky top-0 z-30 flex items-center justify-between border-b border-black bg-[#eeeae4]/90 px-5 py-4 backdrop-blur-xl md:px-8">
          <button
            onClick={() => setOpen(true)}
            aria-label="Open admin navigation"
            className="border border-black p-2 lg:hidden"
          >
            <Menu className="h-5 w-5" />
          </button>
          <div className="ml-auto text-right">
            <p className="font-label-caps text-[9px] font-bold uppercase">
              Morgan Lee
            </p>
            <p className="font-label-caps text-[8px] uppercase text-black/40">
              Collection director
            </p>
          </div>
        </header>
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={location.pathname}
            initial={reduceMotion ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? undefined : { opacity: 0, y: -5 }}
            transition={{ duration: reduceMotion ? 0 : 0.24 }}
          >
            <Outlet />
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  );
}
