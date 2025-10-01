import CustomerSignupForm from "@/components/Auth/CustomerSignupForm";

export default function CustomerSignupPage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-[#f9f9f9] p-4">
      <div className="bg-white p-8 rounded-lg shadow-lg w-full max-w-md">
        <h1 className="text-2xl font-bold text-[#4CAF50] mb-6 text-center">Customer Sign Up</h1>
        <CustomerSignupForm />
      </div>
    </div>
  );
}
