import SignInForm from "@/components/Auth/SignInForm";

export default function SignInPage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-[#f9f9f9] p-4">
      <div className="bg-white p-8 rounded-lg shadow-lg w-full max-w-md">
        <h1 className="text-3xl font-bold text-[#4CAF50] mb-6 text-center">Welcome Back!</h1>
        <SignInForm />
      </div>
    </div>
  );
}
