import React, { useState } from "react";
import {
  ArrowRight,
  Check,
  Edit3,
  Eye,
  PackagePlus,
  Search,
  TrendingUp,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import {
  CATALOG_PRODUCTS,
  JOURNAL_POSTS,
  LOOKBOOKS,
  MOCK_ORDERS,
  formatPrice,
} from "../data/site";

export function AdminLoginPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("ops@hoodie.demo");
  const enter = (e: React.FormEvent) => {
    e.preventDefault();
    localStorage.setItem("hoodie-admin-session", email);
    navigate("/admin");
  };
  return (
    <main className="grid min-h-screen bg-black text-white lg:grid-cols-2">
      <section className="flex flex-col justify-between border-r border-white/20 p-8 md:p-14">
        <div>
          <p className="font-display-xl text-4xl font-black uppercase">
            Hoodie / Ops
          </p>
          <p className="font-label-caps text-[9px] uppercase tracking-[.28em] text-white/40">
            Frontend operations concept
          </p>
        </div>
        <div>
          <p className="max-w-lg font-display-xl text-5xl font-black uppercase leading-[.9] md:text-7xl">
            Operate the same system customers see.
          </p>
          <p className="mt-6 max-w-md text-sm leading-relaxed text-white/50">
            Catalogue, stock, orders, customers, editorial, and activity are
            represented with durable routes and mock data.
          </p>
        </div>
        <p className="font-label-caps text-[8px] uppercase text-white/30">
          No real credentials or data are used
        </p>
      </section>
      <section className="grid place-items-center bg-[#eeeae4] p-7 text-black">
        <form
          onSubmit={enter}
          className="w-full max-w-md border border-black bg-[#faf9f9] p-7"
        >
          <p className="font-label-caps text-[9px] uppercase text-black/45">
            Protected concept route
          </p>
          <h1 className="mt-3 font-display-xl text-4xl font-black uppercase">
            Open operations
          </h1>
          <label className="mt-8 block">
            <span className="font-label-caps text-[9px] font-bold uppercase">
              Operator email
            </span>
            <input
              required
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-2 w-full border border-black bg-transparent p-4"
            />
          </label>
          <label className="mt-4 block">
            <span className="font-label-caps text-[9px] font-bold uppercase">
              Demo access code
            </span>
            <input
              required
              defaultValue="HOODIE-2026"
              className="mt-2 w-full border border-black bg-transparent p-4"
            />
          </label>
          <button className="mt-4 flex w-full items-center justify-center gap-2 bg-black p-4 font-label-caps text-[9px] font-bold uppercase text-white">
            Enter workspace <ArrowRight className="h-4 w-4" />
          </button>
        </form>
      </section>
    </main>
  );
}

export function AdminOverviewPage() {
  return (
    <AdminPage title="Collection overview" eyebrow="Wednesday / 26 August 2026">
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <Metric
          label="Net sales"
          value="$8,420"
          meta="+12.4% vs prior period"
        />
        <Metric label="Orders" value="184" meta="21 need attention" />
        <Metric
          label="Sell-through"
          value="68%"
          meta="Winter System 04 leads"
        />
        <Metric label="Returning" value="34%" meta="+5.2 points" />
      </div>
      <div className="mt-8 grid gap-6 xl:grid-cols-[1.3fr_.7fr]">
        <Panel title="Demand / last 07 days">
          <div className="flex h-64 items-end gap-3 pt-8">
            {[38, 62, 48, 75, 58, 88, 72].map((height, index) => (
              <div
                key={index}
                className="flex flex-1 flex-col justify-end gap-2"
              >
                <div
                  className="bg-black transition-all hover:bg-[#6c6b66]"
                  style={{ height: `${height}%` }}
                />
                <span className="text-center font-label-caps text-[8px] uppercase">
                  {["Thu", "Fri", "Sat", "Sun", "Mon", "Tue", "Wed"][index]}
                </span>
              </div>
            ))}
          </div>
        </Panel>
        <Panel title="Operations queue">
          <ul className="divide-y divide-black">
            {[
              ["12", "Orders to pack"],
              ["04", "Low-stock variants"],
              ["07", "Open fit questions"],
              ["03", "Editorial drafts"],
            ].map(([n, label]) => (
              <li
                key={label}
                className="flex items-center justify-between py-4"
              >
                <span className="text-sm">{label}</span>
                <strong className="font-label-caps text-xs">{n}</strong>
              </li>
            ))}
          </ul>
        </Panel>
      </div>
      <div className="mt-8">
        <Panel title="Latest orders">
          <OrderTable rows={MOCK_ORDERS} />
        </Panel>
      </div>
    </AdminPage>
  );
}

export function AdminProductsPage() {
  return (
    <AdminPage
      title="Product records"
      eyebrow="Catalogue / 08 active pieces"
      action="New product"
    >
      <Panel title="Published catalogue">
        <TableHead
          labels={["Product", "Collection", "Price", "Variants", "State"]}
        />
        {CATALOG_PRODUCTS.map((item) => (
          <div
            key={item.id}
            className="grid grid-cols-[1.5fr_1fr_.6fr_.5fr_.5fr] items-center gap-3 border-t border-black/20 py-4 text-sm"
          >
            <div className="flex items-center gap-3">
              <img src={item.image} alt="" className="h-12 w-10 object-cover" />
              <span className="font-bold">{item.name}</span>
            </div>
            <span className="text-black/50">{item.collection}</span>
            <span>{formatPrice(item.price)}</span>
            <span>{item.sizes.length}</span>
            <span className="font-label-caps text-[8px] font-bold uppercase">
              Published
            </span>
          </div>
        ))}
      </Panel>
    </AdminPage>
  );
}

export function AdminInventoryPage() {
  return (
    <AdminPage title="Inventory" eyebrow="Variant control / demo stock">
      <div className="grid gap-3 sm:grid-cols-3">
        <Metric label="Units available" value="52" meta="Across 29 variants" />
        <Metric label="Low stock" value="04" meta="Below 2 units" />
        <Metric label="Out of stock" value="01" meta="Restock alerts: 18" />
      </div>
      <div className="mt-8">
        <Panel title="Stock by variant">
          <TableHead labels={["SKU", "Piece", "Size", "Available", "Status"]} />
          {CATALOG_PRODUCTS.flatMap((item) =>
            item.sizes.slice(0, 2).map((size) => ({ item, size })),
          ).map(({ item, size }) => {
            const stock = item.stock?.[size] || 0;
            return (
              <div
                key={`${item.id}-${size}`}
                className="grid grid-cols-5 gap-3 border-t border-black/20 py-4 text-sm"
              >
                <span className="font-label-caps text-[9px]">{item.sku}</span>
                <span className="truncate">{item.name}</span>
                <span>{size}</span>
                <span>{stock}</span>
                <span
                  className={`font-label-caps text-[8px] font-bold uppercase ${stock < 2 ? "text-red-700" : ""}`}
                >
                  {stock === 0 ? "Restock" : stock < 2 ? "Low" : "Ready"}
                </span>
              </div>
            );
          })}
        </Panel>
      </div>
    </AdminPage>
  );
}

export function AdminOrdersPage() {
  return (
    <AdminPage
      title="Orders"
      eyebrow="Fulfilment / 04 visible records"
      action="Export"
    >
      <Panel title="Active order ledger">
        <OrderTable rows={MOCK_ORDERS} />
      </Panel>
    </AdminPage>
  );
}

export function AdminCustomersPage() {
  const names = [
    "Mika Tan",
    "Noah Kim",
    "Avery Chen",
    "Sora Malik",
    "Alex Morgan",
  ];
  return (
    <AdminPage title="Customers" eyebrow="Relationship record / mock profiles">
      <div className="grid gap-3 sm:grid-cols-3">
        <Metric label="Profiles" value="1,248" meta="+38 this month" />
        <Metric label="Repeat rate" value="34%" meta="Healthy cohort" />
        <Metric
          label="Saved items"
          value="3,416"
          meta="Across local wishlists"
        />
      </div>
      <div className="mt-8">
        <Panel title="Recent profiles">
          <TableHead
            labels={[
              "Customer",
              "Email",
              "Orders",
              "Lifetime value",
              "Segment",
            ]}
          />
          {names.map((name, index) => (
            <div
              key={name}
              className="grid grid-cols-5 gap-3 border-t border-black/20 py-4 text-sm"
            >
              <strong>{name}</strong>
              <span className="truncate text-black/50">
                {name.toLowerCase().replace(" ", ".")}@example.com
              </span>
              <span>{index + 1}</span>
              <span>{formatPrice(48 + index * 37)}</span>
              <span className="font-label-caps text-[8px] uppercase">
                {index % 2 ? "New" : "Returning"}
              </span>
            </div>
          ))}
        </Panel>
      </div>
    </AdminPage>
  );
}

export function AdminContentPage() {
  return (
    <AdminPage
      title="Editorial"
      eyebrow="Lookbooks and field notes"
      action="New story"
    >
      <div className="grid gap-6 lg:grid-cols-2">
        <Panel title="Lookbook issues">
          {LOOKBOOKS.map((item) => (
            <div
              key={item.slug}
              className="flex gap-4 border-t border-black/20 py-4 first:border-t-0"
            >
              <img src={item.image} alt="" className="h-20 w-24 object-cover" />
              <div className="flex-1">
                <p className="font-display-xl text-xl font-black uppercase">
                  {item.title}
                </p>
                <p className="font-label-caps text-[8px] uppercase text-black/45">
                  {item.issue} · Published
                </p>
              </div>
              <Edit3 className="h-4 w-4" />
            </div>
          ))}
        </Panel>
        <Panel title="Journal queue">
          {JOURNAL_POSTS.map((item, index) => (
            <div
              key={item.slug}
              className="flex items-center justify-between border-t border-black/20 py-5 first:border-t-0"
            >
              <div>
                <p className="font-bold">{item.title}</p>
                <p className="mt-1 font-label-caps text-[8px] uppercase text-black/45">
                  {item.category} · {index ? "Published" : "Featured"}
                </p>
              </div>
              <Eye className="h-4 w-4" />
            </div>
          ))}
        </Panel>
      </div>
    </AdminPage>
  );
}

export function AdminAnalyticsPage() {
  return (
    <AdminPage title="Analytics" eyebrow="Frontend concept / sample trends">
      <div className="grid gap-3 sm:grid-cols-3">
        <Metric label="Conversion" value="3.8%" meta="+0.7 points" />
        <Metric label="Bag recovery" value="18%" meta="Demo lifecycle target" />
        <Metric label="Product depth" value="4.2" meta="Pages per visitor" />
      </div>
      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <Panel title="Top decision paths">
          {[
            ["Catalogue → Product → Bag", 68],
            ["Lookbook → Product", 44],
            ["Search → Compare → Product", 31],
            ["Wishlist → Bag", 22],
          ].map(([label, value]) => (
            <div key={label as string} className="py-3">
              <div className="flex justify-between text-sm">
                <span>{label}</span>
                <span>{value}%</span>
              </div>
              <div className="mt-2 h-2 bg-black/10">
                <div
                  className="h-full bg-black"
                  style={{ width: `${value}%` }}
                />
              </div>
            </div>
          ))}
        </Panel>
        <Panel title="Interpretation">
          <TrendingUp className="h-6 w-6" />
          <p className="mt-7 font-display-xl text-3xl font-black uppercase">
            Information is carrying conversion
          </p>
          <p className="mt-4 text-sm leading-relaxed text-black/55">
            Visitors who compare or read measurements are modeled as more likely
            to continue. Production analytics should validate this without
            collecting unnecessary personal data.
          </p>
        </Panel>
      </div>
    </AdminPage>
  );
}

export function AdminActivityPage() {
  const events = [
    "Morgan published Weight & Space",
    "Inventory warning created for prod-3 / S",
    "Order HD-260826-1042 moved to Processing",
    "Journal draft updated",
    "Member code UNIFORM15 activated",
  ];
  return (
    <AdminPage title="Activity log" eyebrow="Audit trail / concept">
      <Panel title="Latest operations">
        {events.map((event, index) => (
          <div
            key={event}
            className="grid grid-cols-[80px_1fr_auto] gap-4 border-t border-black/20 py-5 first:border-t-0"
          >
            <span className="font-label-caps text-[8px] text-black/45">{`0${9 - index}:2${index}`}</span>
            <span className="text-sm">{event}</span>
            <span className="font-label-caps text-[8px] uppercase">Morgan</span>
          </div>
        ))}
      </Panel>
    </AdminPage>
  );
}

export function AdminSettingsPage() {
  const [saved, setSaved] = useState(false);
  return (
    <AdminPage title="Settings" eyebrow="Storefront configuration">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          setSaved(true);
        }}
        className="grid gap-6 lg:grid-cols-2"
      >
        <Panel title="Commerce defaults">
          <Input label="Store name" value="Hoodie Supply Co." />
          <Input label="Free shipping threshold" value="$75.00" />
          <Input label="Return window" value="14 days" />
        </Panel>
        <Panel title="Publishing controls">
          <label className="flex items-center justify-between border-b border-black/20 py-4 text-sm">
            Enable catalogue search
            <input type="checkbox" defaultChecked />
          </label>
          <label className="flex items-center justify-between border-b border-black/20 py-4 text-sm">
            Show live stock count
            <input type="checkbox" defaultChecked />
          </label>
          <label className="flex items-center justify-between border-b border-black/20 py-4 text-sm">
            Open guided demo
            <input type="checkbox" defaultChecked />
          </label>
          <button className="mt-6 flex w-full items-center justify-center gap-2 bg-black p-4 font-label-caps text-[9px] font-bold uppercase text-white">
            {saved && <Check className="h-4 w-4" />}
            {saved ? "Settings saved locally" : "Save demo settings"}
          </button>
        </Panel>
      </form>
    </AdminPage>
  );
}

function AdminPage({
  title,
  eyebrow,
  action,
  children,
}: {
  title: string;
  eyebrow: string;
  action?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="p-5 md:p-8">
      <div className="mb-8 flex items-end justify-between gap-4">
        <div>
          <p className="font-label-caps text-[9px] uppercase tracking-[.22em] text-black/45">
            {eyebrow}
          </p>
          <h1 className="mt-2 font-display-xl text-4xl font-black uppercase md:text-6xl">
            {title}
          </h1>
        </div>
        {action && (
          <button className="flex items-center gap-2 bg-black px-5 py-3 font-label-caps text-[9px] font-bold uppercase text-white">
            <PackagePlus className="h-4 w-4" />
            {action}
          </button>
        )}
      </div>
      {children}
    </div>
  );
}
function Metric({
  label,
  value,
  meta,
}: {
  label: string;
  value: string;
  meta: string;
}) {
  return (
    <article className="border border-black bg-[#faf9f9] p-5">
      <p className="font-label-caps text-[8px] font-bold uppercase text-black/45">
        {label}
      </p>
      <p className="mt-7 font-display-xl text-4xl font-black uppercase">
        {value}
      </p>
      <p className="mt-2 text-xs text-black/45">{meta}</p>
    </article>
  );
}
function Panel({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="overflow-x-auto border border-black bg-[#faf9f9] p-5">
      <h2 className="mb-5 font-label-caps text-[9px] font-bold uppercase tracking-wider">
        {title}
      </h2>
      <div className="min-w-[620px] lg:min-w-0">{children}</div>
    </section>
  );
}
function TableHead({ labels }: { labels: string[] }) {
  return (
    <div className="grid grid-cols-5 gap-3 border-y border-black py-3 font-label-caps text-[8px] font-bold uppercase text-black/45">
      {labels.map((label) => (
        <span key={label}>{label}</span>
      ))}
    </div>
  );
}
function OrderTable({ rows }: { rows: typeof MOCK_ORDERS }) {
  return (
    <>
      <TableHead labels={["Order", "Customer", "Status", "Items", "Total"]} />
      {rows.map((order) => (
        <div
          key={order.id}
          className="grid grid-cols-5 gap-3 border-b border-black/20 py-4 text-sm"
        >
          <span className="font-label-caps text-[9px] font-bold">
            {order.id}
          </span>
          <span>{order.customer}</span>
          <span className="font-label-caps text-[8px] uppercase">
            {order.status}
          </span>
          <span>{order.items}</span>
          <span className="font-bold">{formatPrice(order.total)}</span>
        </div>
      ))}
    </>
  );
}
function Input({ label, value }: { label: string; value: string }) {
  return (
    <label className="mb-4 block">
      <span className="font-label-caps text-[8px] font-bold uppercase">
        {label}
      </span>
      <input
        defaultValue={value}
        className="mt-2 w-full border border-black bg-transparent p-3 text-sm"
      />
    </label>
  );
}
