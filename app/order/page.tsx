import OrderForm from "../../components/order/OrderForm";

export default function OrderPage() {
  return (
    <main className="min-h-screen bg-[#f8f5f0] py-12">
      <div className="max-w-7xl mx-auto px-6">
        <OrderForm />
      </div>
    </main>
  );
}
