import Header from '@/components/Layout/Header';
import PrivateRoute from '@/components/Auth/PrivateRoute';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <PrivateRoute>
      <div className="min-h-screen bg-gray-50">
        <Header />
        <main className="container mx-auto px-4 py-6">
          {children}
        </main>
      </div>
    </PrivateRoute>
  );
}