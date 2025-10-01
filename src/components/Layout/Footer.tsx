import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-gray-800 text-white mt-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 border-b border-gray-700 pb-8">
          
          {/* Company Info */}
          <div>
            <h4 className="text-lg font-bold text-[#4CAF50] mb-3">FastBuka</h4>
            <p className="text-sm text-gray-400">
              Your fastest route to delicious food.
            </p>
          </div>

          {/* Links */}
          <div>
            <h5 className="font-semibold mb-3">Company</h5>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><Link href="" className="hover:text-white">About Us</Link></li>
              <li><Link href="" className="hover:text-white">Careers</Link></li>
              <li><Link href="" className="hover:text-white">Terms & Conditions</Link></li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h5 className="font-semibold mb-3">Support</h5>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><Link href="" className="hover:text-white">Help Center</Link></li>
              <li><Link href="" className="hover:text-white">FAQs</Link></li>
              <li><Link href="" className="hover:text-white">Contact Us</Link></li>
            </ul>
          </div>

          {/* Connect */}
          <div>
            <h5 className="font-semibold mb-3">Partner With Us</h5>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><Link href="/signup/vendor" className="hover:text-white">Sign Up as Vendor</Link></li>
              <li><Link href="" className="hover:text-white">Delivery Program</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-8 text-center text-sm text-gray-500">
          &copy; {new Date().getFullYear()} FastBuka. All rights reserved.
        </div>
      </div>
    </footer>
  );
}