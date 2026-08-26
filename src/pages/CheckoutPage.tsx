import React, { useState } from "react";
import { Check, LockKeyhole } from "lucide-react";
import { Navigate, useNavigate } from "react-router-dom";
import { formatPrice } from "../data/site";
import { useCommerce } from "../store/CommerceContext";

const steps = ["Contact", "Delivery", "Payment"];
export default function CheckoutPage() {
  const commerce = useCommerce();
  const navigate = useNavigate();
  const [step, setStep] = useState(0);
  const [email, setEmail] = useState("alex@hoodie.demo");
  const [name, setName] = useState("Alex Morgan");
  const [address, setAddress] = useState("18 Concrete Lane");
  const [city, setCity] = useState("Jakarta");
  if (!commerce.items.length) return <Navigate to="/cart" replace />;
  const shipping = commerce.subtotal >= 75 ? 0 : 8;
  const total = commerce.subtotal + shipping;
  const next = (event: React.FormEvent) => {
    event.preventDefault();
    if (step < 2) setStep(step + 1);
    else {
      localStorage.setItem(
        "hoodie-last-order",
        JSON.stringify({
          id: `HD-${Date.now().toString().slice(-8)}`,
          total,
          email,
        }),
      );
      commerce.clearCart();
      navigate("/checkout/confirmed");
    }
  };
  return (
    <main className="min-h-screen bg-[#eeeae4] px-5 py-10 md:px-10">
      <div className="mx-auto max-w-6xl">
        <div className="flex items-center justify-between border-b border-black pb-5">
          <button
            onClick={() => navigate("/")}
            className="font-display-xl text-3xl font-black uppercase"
          >
            Hoodie
          </button>
          <span className="flex items-center gap-2 font-label-caps text-[9px] uppercase text-black/50">
            <LockKeyhole className="h-4 w-4" /> Frontend demo checkout
          </span>
        </div>
        <div className="mt-12 grid gap-12 lg:grid-cols-[1fr_390px]">
          <section>
            <p className="font-label-caps text-[10px] uppercase tracking-[.25em] text-black/45">
              Secure sequence / 0{step + 1}
            </p>
            <h1 className="mt-3 font-display-xl text-5xl font-black uppercase md:text-7xl">
              {steps[step]}
            </h1>
            <div className="mt-8 grid grid-cols-3 border border-black">
              {steps.map((label, index) => (
                <div
                  key={label}
                  className={`flex items-center gap-2 border-r border-black px-3 py-3 last:border-r-0 ${index <= step ? "bg-black text-white" : ""}`}
                >
                  <span className="font-label-caps text-[9px] font-bold">
                    0{index + 1}
                  </span>
                  <span className="hidden font-label-caps text-[9px] uppercase sm:block">
                    {label}
                  </span>
                </div>
              ))}
            </div>
            <form
              onSubmit={next}
              className="mt-8 border border-black bg-[#faf9f9] p-6 md:p-8"
            >
              {step === 0 && (
                <div className="space-y-5">
                  <Field
                    label="Email for order updates"
                    type="email"
                    value={email}
                    set={setEmail}
                  />
                  <Field label="Full name" value={name} set={setName} />
                  <label className="flex gap-3 text-sm text-black/60">
                    <input type="checkbox" defaultChecked /> Keep me close to
                    new field notes and restocks.
                  </label>
                </div>
              )}
              {step === 1 && (
                <div className="space-y-5">
                  <Field
                    label="Street address"
                    value={address}
                    set={setAddress}
                  />
                  <div className="grid gap-5 sm:grid-cols-2">
                    <Field label="City" value={city} set={setCity} />
                    <Field label="Postal code" value="10110" set={() => {}} />
                  </div>
                  <div className="grid gap-3 sm:grid-cols-2">
                    <Choice
                      title="Standard dispatch"
                      copy="3–5 working days"
                      meta={shipping ? formatPrice(shipping) : "Included"}
                      active
                    />
                    <Choice
                      title="Studio collection"
                      copy="Appointment required"
                      meta="Free"
                    />
                  </div>
                </div>
              )}
              {step === 2 && (
                <div className="space-y-5">
                  <div className="border border-black bg-[#eeeae4] p-4">
                    <p className="font-label-caps text-[9px] font-bold uppercase">
                      Demo card
                    </p>
                    <p className="mt-2 text-sm text-black/55">
                      Use any plausible card details. Nothing leaves this
                      browser and no payment is processed.
                    </p>
                  </div>
                  <Field
                    label="Card number"
                    value="4242 4242 4242 4242"
                    set={() => {}}
                  />
                  <div className="grid grid-cols-2 gap-5">
                    <Field label="Expiry" value="08 / 29" set={() => {}} />
                    <Field label="CVC" value="123" set={() => {}} />
                  </div>
                </div>
              )}
              <div className="mt-8 flex gap-3">
                {step > 0 && (
                  <button
                    type="button"
                    onClick={() => setStep(step - 1)}
                    className="border border-black px-6 py-4 font-label-caps text-[9px] font-bold uppercase"
                  >
                    Back
                  </button>
                )}
                <button className="flex-1 bg-black px-6 py-4 font-label-caps text-[9px] font-bold uppercase text-white">
                  {step === 2
                    ? `Place demo order · ${formatPrice(total)}`
                    : `Continue to ${steps[step + 1]}`}
                </button>
              </div>
            </form>
          </section>
          <aside className="h-fit border border-black bg-black p-6 text-white lg:sticky lg:top-8">
            <p className="font-label-caps text-[9px] uppercase tracking-[.25em] text-white/40">
              Order record
            </p>
            <div className="mt-6 divide-y divide-white/20 border-y border-white/20">
              {commerce.items.map((item) => (
                <div
                  key={`${item.product.id}-${item.size}`}
                  className="flex gap-4 py-4"
                >
                  <img
                    src={item.product.image}
                    alt=""
                    className="h-20 w-16 object-cover"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="font-display-xl text-sm font-black uppercase">
                      {item.product.name}
                    </p>
                    <p className="mt-1 font-label-caps text-[8px] uppercase text-white/45">
                      {item.size} · {item.color} · ×{item.quantity}
                    </p>
                  </div>
                  <p className="font-label-caps text-[9px]">
                    {formatPrice(item.product.price * item.quantity)}
                  </p>
                </div>
              ))}
            </div>
            <dl className="mt-5 space-y-3 text-sm">
              <div className="flex justify-between text-white/55">
                <dt>Dispatch</dt>
                <dd>{shipping ? formatPrice(shipping) : "Included"}</dd>
              </div>
              <div className="flex justify-between border-t border-white/20 pt-4 font-bold">
                <dt>Total</dt>
                <dd>{formatPrice(total)}</dd>
              </div>
            </dl>
          </aside>
        </div>
      </div>
    </main>
  );
}
function Field({
  label,
  value,
  set,
  type = "text",
}: {
  label: string;
  value: string;
  set: (value: string) => void;
  type?: string;
}) {
  return (
    <label className="block">
      <span className="font-label-caps text-[9px] font-bold uppercase">
        {label}
      </span>
      <input
        required
        type={type}
        value={value}
        onChange={(e) => set(e.target.value)}
        className="mt-2 w-full border border-black bg-transparent px-4 py-4 text-sm outline-none focus:bg-[#eeeae4]"
      />
    </label>
  );
}
function Choice({
  title,
  copy,
  meta,
  active = false,
}: {
  title: string;
  copy: string;
  meta: string;
  active?: boolean;
}) {
  return (
    <button
      type="button"
      className={`flex justify-between border border-black p-4 text-left ${active ? "bg-black text-white" : ""}`}
    >
      <span>
        <span className="block font-label-caps text-[9px] font-bold uppercase">
          {title}
        </span>
        <span
          className={`mt-1 block text-xs ${active ? "text-white/55" : "text-black/50"}`}
        >
          {copy}
        </span>
      </span>
      <span className="font-label-caps text-[9px]">{meta}</span>
    </button>
  );
}

export function ConfirmationPage() {
  const navigate = useNavigate();
  const stored = localStorage.getItem("hoodie-last-order");
  const order = stored
    ? JSON.parse(stored)
    : { id: "HD-DEMO-0001", total: 0, email: "your inbox" };
  return (
    <main className="grid min-h-screen place-items-center bg-black px-5 py-16 text-white">
      <section className="w-full max-w-3xl border border-white/30 p-8 text-center md:p-16">
        <div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-white text-black">
          <Check className="h-7 w-7" />
        </div>
        <p className="mt-8 font-label-caps text-[10px] uppercase tracking-[.25em] text-white/45">
          Demo order / {order.id}
        </p>
        <h1 className="mt-4 font-display-xl text-5xl font-black uppercase leading-[.9] md:text-8xl">
          The rotation is recorded
        </h1>
        <p className="mx-auto mt-7 max-w-lg text-base leading-relaxed text-white/55">
          A real product would now send confirmation to {order.email}, reserve
          inventory, and begin fulfilment. This frontend demo keeps the complete
          outcome visible without a backend.
        </p>
        <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
          <button
            onClick={() => navigate("/account/orders")}
            className="bg-white px-6 py-4 font-label-caps text-[9px] font-bold uppercase text-black"
          >
            Track demo order
          </button>
          <button
            onClick={() => navigate("/shop")}
            className="border border-white px-6 py-4 font-label-caps text-[9px] font-bold uppercase"
          >
            Return to catalogue
          </button>
        </div>
      </section>
    </main>
  );
}
