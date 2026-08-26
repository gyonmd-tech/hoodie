import React, { useState } from "react";
import {
  ArrowRight,
  Box,
  Heart,
  LogIn,
  PackageCheck,
  RotateCcw,
  UserRound,
} from "lucide-react";
import { Link, Navigate, useNavigate, useParams } from "react-router-dom";
import { PageIntro } from "../components/PageIntro";
import { ProductCard } from "../components/ProductCard";
import { CATALOG_PRODUCTS, MOCK_ORDERS, formatPrice } from "../data/site";
import { useCommerce } from "../store/CommerceContext";

export function LoginPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("member@hoodie.demo");
  const [sent, setSent] = useState(false);
  const enter = (event: React.FormEvent) => {
    event.preventDefault();
    localStorage.setItem(
      "hoodie-customer-session",
      JSON.stringify({ email, name: "Alex Morgan" }),
    );
    setSent(true);
    window.setTimeout(() => navigate("/account"), 450);
  };
  return (
    <main>
      <PageIntro
        eyebrow="Member access / frontend simulation"
        title="Keep your decisions close"
        copy="Save a shortlist, follow an order, and request a return from one calm workspace. No password is required in this concept demo."
      />
      <section className="mx-auto max-w-xl px-5 py-16 md:px-10">
        <form onSubmit={enter} className="border border-black bg-[#eeeae4] p-7">
          <LogIn className="h-7 w-7" />
          <h2 className="mt-6 font-display-xl text-3xl font-black uppercase">
            Enter with a demo link
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-black/55">
            We will simulate a secure email link and open a prefilled member
            account on this device.
          </p>
          <label className="mt-7 block">
            <span className="font-label-caps text-[9px] font-bold uppercase">
              Email address
            </span>
            <input
              required
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-2 w-full border border-black bg-white px-4 py-4 outline-none"
            />
          </label>
          <button className="mt-3 w-full bg-black px-5 py-4 font-label-caps text-[9px] font-bold uppercase text-white">
            {sent ? "Access confirmed" : "Send secure access link"}
          </button>
          <p className="mt-4 font-label-caps text-[8px] uppercase leading-relaxed text-black/40">
            Demo access is stored in localStorage. No personal data is
            transmitted.
          </p>
        </form>
      </section>
    </main>
  );
}

export function AccountPage() {
  const commerce = useCommerce();
  return (
    <main>
      <PageIntro
        eyebrow="Member workspace / Alex Morgan"
        title="Your uniform record"
        copy="The useful parts of an account, arranged around actions: follow what is moving, return what does not fit, and revisit what you saved."
      />
      <section className="mx-auto max-w-[1440px] px-5 py-16 md:px-10">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <AccountCard
            to="/account/orders"
            icon={PackageCheck}
            title="Orders"
            meta={`${MOCK_ORDERS.length} records`}
            copy="Track fulfilment and reopen every order detail."
          />
          <AccountCard
            to="/account/wishlist"
            icon={Heart}
            title="Saved pieces"
            meta={`${commerce.wishlistIds.length} pieces`}
            copy="Keep candidates without forcing them into the bag."
          />
          <AccountCard
            to="/account/returns"
            icon={RotateCcw}
            title="Returns"
            meta="Self-service"
            copy="Check eligibility and create a clear return request."
          />
          <AccountCard
            to="/account/profile"
            icon={UserRound}
            title="Profile"
            meta="Local demo"
            copy="Manage delivery, contact, and communication details."
          />
        </div>
        <div className="mt-14 grid gap-8 lg:grid-cols-[1.3fr_.7fr]">
          <section>
            <div className="flex items-end justify-between">
              <div>
                <p className="font-label-caps text-[9px] uppercase tracking-wider text-black/45">
                  Current movement
                </p>
                <h2 className="mt-2 font-display-xl text-4xl font-black uppercase">
                  Recent orders
                </h2>
              </div>
              <Link
                to="/account/orders"
                className="font-label-caps text-[9px] font-bold uppercase underline"
              >
                All orders
              </Link>
            </div>
            <OrderList orders={MOCK_ORDERS.slice(0, 3)} />
          </section>
          <aside className="border border-black bg-black p-7 text-white">
            <p className="font-label-caps text-[9px] uppercase tracking-wider text-white/40">
              Fit support
            </p>
            <h2 className="mt-4 font-display-xl text-4xl font-black uppercase">
              Not certain yet?
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-white/55">
              Compare measurements against a garment you already trust, or send
              us the silhouette you want to repeat.
            </p>
            <Link
              to="/contact"
              className="mt-8 inline-flex items-center gap-2 bg-white px-5 py-3 font-label-caps text-[9px] font-bold uppercase text-black"
            >
              Ask the studio <ArrowRight className="h-4 w-4" />
            </Link>
          </aside>
        </div>
      </section>
    </main>
  );
}

export function OrdersPage() {
  return (
    <main>
      <PageIntro
        eyebrow="Member record / 04 orders"
        title="Orders in motion"
        copy="Every order keeps its status, delivery context, and next available action in one place."
      />
      <section className="mx-auto max-w-5xl px-5 py-16 md:px-10">
        <OrderList orders={MOCK_ORDERS} />
      </section>
    </main>
  );
}

export function OrderDetailPage() {
  const { id } = useParams();
  const order = MOCK_ORDERS.find((item) => item.id === id) || MOCK_ORDERS[0];
  const product =
    CATALOG_PRODUCTS[Number(order.id.slice(-1)) % CATALOG_PRODUCTS.length];
  return (
    <main>
      <PageIntro
        eyebrow={`Order / ${order.id}`}
        title={order.status}
        copy={`Placed ${order.date}. This page demonstrates a complete post-purchase state, including timeline, items, delivery and support actions.`}
      />
      <section className="mx-auto grid max-w-5xl gap-8 px-5 py-16 md:px-10 lg:grid-cols-[1fr_320px]">
        <div>
          <h2 className="font-display-xl text-3xl font-black uppercase">
            Fulfilment timeline
          </h2>
          <ol className="mt-7 border-l border-black">
            {[
              "Order accepted",
              "Inventory allocated",
              order.status === "Delivered" ? "Delivered" : "Preparing dispatch",
            ].map((label, index) => (
              <li key={label} className="relative pb-8 pl-7 last:pb-0">
                <span className="absolute -left-2 top-0 grid h-4 w-4 place-items-center rounded-full bg-black text-white">
                  <span className="h-1 w-1 rounded-full bg-white" />
                </span>
                <p className="font-label-caps text-[9px] font-bold uppercase">
                  {label}
                </p>
                <p className="mt-1 text-sm text-black/50">
                  {index === 0 ? order.date : "Demo system update"}
                </p>
              </li>
            ))}
          </ol>
          <h2 className="mt-14 font-display-xl text-3xl font-black uppercase">
            Included pieces
          </h2>
          <article className="mt-6 flex gap-5 border-y border-black py-5">
            <img
              src={product.image}
              alt=""
              className="h-32 w-28 object-cover"
            />
            <div className="flex-1">
              <h3 className="font-display-xl text-xl font-black uppercase">
                {product.name}
              </h3>
              <p className="mt-2 font-label-caps text-[9px] uppercase text-black/45">
                L · {product.colors[0].name} · ×{order.items}
              </p>
              <p className="mt-5 font-label-caps text-sm font-bold">
                {formatPrice(order.total)}
              </p>
            </div>
          </article>
        </div>
        <aside className="h-fit border border-black bg-[#eeeae4] p-6">
          <p className="font-label-caps text-[9px] uppercase text-black/45">
            Delivery record
          </p>
          <p className="mt-4 text-sm leading-relaxed">
            Alex Morgan
            <br />
            18 Concrete Lane
            <br />
            Jakarta 10110
          </p>
          <div className="mt-6 border-t border-black pt-6">
            <Link
              to="/account/returns"
              className="block w-full bg-black px-4 py-3 text-center font-label-caps text-[9px] font-bold uppercase text-white"
            >
              Start a return
            </Link>
            <Link
              to="/contact"
              className="mt-2 block w-full border border-black px-4 py-3 text-center font-label-caps text-[9px] font-bold uppercase"
            >
              Ask about this order
            </Link>
          </div>
        </aside>
      </section>
    </main>
  );
}

export function WishlistPage() {
  const commerce = useCommerce();
  const products = CATALOG_PRODUCTS.filter((item) =>
    commerce.wishlistIds.includes(item.id),
  );
  return (
    <main>
      <PageIntro
        eyebrow={`Saved system / ${products.length.toString().padStart(2, "0")} pieces`}
        title="Shortlist without pressure"
        copy="Save what deserves another look. This list stays on the device and can move directly into comparison or the bag."
      />
      <section className="mx-auto max-w-[1440px] px-5 py-16 md:px-10">
        {products.length ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {products.map((item, index) => (
              <ProductCard key={item.id} product={item} index={index} />
            ))}
          </div>
        ) : (
          <Empty
            title="No pieces saved"
            copy="The heart control on every product builds this shortlist."
            to="/shop"
            action="Explore catalogue"
          />
        )}
      </section>
    </main>
  );
}

export function ReturnsPage() {
  const [done, setDone] = useState(false);
  return (
    <main>
      <PageIntro
        eyebrow="Post-purchase / self-service"
        title="Return with context"
        copy="A useful return flow explains eligibility early, asks only what operations need, and gives the customer a durable reference."
      />
      <section className="mx-auto max-w-2xl px-5 py-16 md:px-10">
        {done ? (
          <Empty
            title="Request recorded"
            copy="Demo return RT-2608-18 is ready. A real system would now send label and collection instructions."
            to="/account/orders"
            action="Back to orders"
          />
        ) : (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setDone(true);
            }}
            className="space-y-5 border border-black p-7"
          >
            <label className="block">
              <span className="font-label-caps text-[9px] font-bold uppercase">
                Order
              </span>
              <select className="mt-2 w-full border border-black bg-transparent p-4 text-sm">
                {MOCK_ORDERS.map((item) => (
                  <option key={item.id}>
                    {item.id} · {item.date}
                  </option>
                ))}
              </select>
            </label>
            <label className="block">
              <span className="font-label-caps text-[9px] font-bold uppercase">
                Reason
              </span>
              <select className="mt-2 w-full border border-black bg-transparent p-4 text-sm">
                <option>Fit was not right</option>
                <option>Changed my decision</option>
                <option>Construction issue</option>
              </select>
            </label>
            <label className="block">
              <span className="font-label-caps text-[9px] font-bold uppercase">
                Useful detail
              </span>
              <textarea
                className="mt-2 min-h-32 w-full border border-black bg-transparent p-4 text-sm"
                placeholder="Tell the studio what would make the next fit better."
              />
            </label>
            <label className="flex gap-3 text-sm text-black/55">
              <input required type="checkbox" /> The item is unworn and the
              original labels remain attached.
            </label>
            <button className="w-full bg-black p-4 font-label-caps text-[9px] font-bold uppercase text-white">
              Create demo return
            </button>
          </form>
        )}
      </section>
    </main>
  );
}

export function ProfilePage() {
  const [saved, setSaved] = useState(false);
  return (
    <main>
      <PageIntro
        eyebrow="Member settings / local demo"
        title="Profile and delivery"
        copy="Keep the details that remove friction from the next order, while leaving marketing choices explicit."
      />
      <section className="mx-auto max-w-2xl px-5 py-16 md:px-10">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            setSaved(true);
          }}
          className="grid gap-5 border border-black p-7"
        >
          <TextInput label="Full name" value="Alex Morgan" />
          <TextInput label="Email" value="member@hoodie.demo" />
          <TextInput
            label="Default address"
            value="18 Concrete Lane, Jakarta 10110"
          />
          <label className="flex gap-3 text-sm text-black/60">
            <input type="checkbox" defaultChecked /> Send restock and order
            updates.
          </label>
          <button className="bg-black p-4 font-label-caps text-[9px] font-bold uppercase text-white">
            {saved ? "Saved on this device" : "Save profile"}
          </button>
        </form>
      </section>
    </main>
  );
}

function AccountCard({
  to,
  icon: Icon,
  title,
  meta,
  copy,
}: {
  to: string;
  icon: React.ElementType;
  title: string;
  meta: string;
  copy: string;
}) {
  return (
    <Link
      to={to}
      className="group min-h-64 border border-black p-6 transition-colors hover:bg-black hover:text-white"
    >
      <Icon className="h-6 w-6" />
      <p className="mt-12 font-label-caps text-[9px] uppercase opacity-45">
        {meta}
      </p>
      <h2 className="mt-2 font-display-xl text-3xl font-black uppercase">
        {title}
      </h2>
      <p className="mt-3 text-sm leading-relaxed opacity-55">{copy}</p>
    </Link>
  );
}
function OrderList({ orders }: { orders: typeof MOCK_ORDERS }) {
  return (
    <div className="mt-7 divide-y divide-black border-y border-black">
      {orders.map((order) => (
        <Link
          key={order.id}
          to={`/account/orders/${order.id}`}
          className="grid gap-3 py-5 transition-transform hover:translate-x-1 sm:grid-cols-[1fr_150px_100px_auto] sm:items-center"
        >
          <span className="font-label-caps text-[10px] font-bold">
            {order.id}
          </span>
          <span className="text-sm text-black/50">{order.date}</span>
          <span className="font-label-caps text-[9px] uppercase">
            {order.status}
          </span>
          <span className="font-label-caps text-[10px] font-bold sm:text-right">
            {formatPrice(order.total)}
          </span>
        </Link>
      ))}
    </div>
  );
}
function Empty({
  title,
  copy,
  to,
  action,
}: {
  title: string;
  copy: string;
  to: string;
  action: string;
}) {
  return (
    <div className="border border-black p-10 text-center">
      <Box className="mx-auto h-8 w-8" />
      <h2 className="mt-5 font-display-xl text-4xl font-black uppercase">
        {title}
      </h2>
      <p className="mx-auto mt-3 max-w-md text-sm text-black/50">{copy}</p>
      <Link
        to={to}
        className="mt-7 inline-flex bg-black px-6 py-3 font-label-caps text-[9px] font-bold uppercase text-white"
      >
        {action}
      </Link>
    </div>
  );
}
function TextInput({ label, value }: { label: string; value: string }) {
  return (
    <label>
      <span className="font-label-caps text-[9px] font-bold uppercase">
        {label}
      </span>
      <input
        defaultValue={value}
        className="mt-2 w-full border border-black bg-transparent p-4 text-sm"
      />
    </label>
  );
}
