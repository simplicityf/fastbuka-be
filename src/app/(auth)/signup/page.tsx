import Link from 'next/link';

export default function SignUpSelector() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-[#f9f9f9] p-4">
      <div className="bg-white p-8 rounded-lg shadow-lg w-full max-w-md text-center">
        <h1 className="text-3xl font-bold text-[#4CAF50] mb-6">Join FastBuka</h1>
        <p className="mb-8 text-gray-600">Choose your role to get started.</p>
        
        <div className="space-y-4">
          <Link href="/signup/customer" className="block w-full">
            <button className="w-full bg-[#4CAF50] text-white py-3 rounded-lg hover:bg-green-700 transition duration-300 font-semibold shadow-md">
              Sign Up as Customer 🍔
            </button>
          </Link>

          <Link href="/signup/vendor" className="block w-full">
            <button className="w-full border border-[#4CAF50] text-[#4CAF50] py-3 rounded-lg hover:bg-green-50 transition duration-300 font-semibold shadow-sm">
              Sign Up as Vendor 🏪
            </button>
          </Link>
        </div>
        
        <p className="mt-8 text-sm text-gray-500">
          Already have an account? <Link href="/signin" className="text-[#4CAF50] hover:underline">Sign In</Link>
        </p>
      </div>
    </div>
  );
}