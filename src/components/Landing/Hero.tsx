import Link from 'next/link';
import Button from '../UI/Button';

export default function Hero() {
  return (
    <section className="bg-white py-20 md:py-32">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between">
        
        {/* Left Side: Text and Call to Action */}
        <div className="md:w-1/2 mb-10 md:mb-0">
          <h1 className="text-5xl md:text-6xl font-extrabold text-gray-900 leading-tight">
            FastBuka: <span className="text-[#4CAF50]">Delicious Food, Delivered Fast.</span>
          </h1>
          <p className="mt-4 text-xl text-gray-600 max-w-lg">
            Craving local favorites or international cuisine? Order from the best restaurants near you and get it delivered hot.
          </p>
          <div className="mt-8 flex space-x-4">
            <Link href="/signup/customer">
              <Button>
                Order Now!
              </Button>
            </Link>
            <Link href="/signup/vendor">
              <Button>
                Join as a Vendor
              </Button>
            </Link>
          </div>
        </div>

        {/* Right Side: Image Placeholder */}
        <div className="md:w-1/2 flex justify-center">
          <div className="w-full max-w-md h-72 bg-[#4CAF50]/10 rounded-xl flex items-center justify-center shadow-2xl">
            <p className="text-[#4CAF50] text-xl font-bold">Fast Buka No.1 Food Delivery App</p>
          </div>
        </div>

      </div>
    </section>
  );
}