'use client';
import { useAuth } from '@/lib/authContext';
import Link from 'next/link';
import { LayoutDashboard, ShoppingBag } from 'lucide-react';
import { usePathname } from 'next/navigation';

export default function AdminBridge() {
  const { user } = useAuth();
  const pathname = usePathname();

  if (user?.role !== 'admin') return null;

  const isAdminPath = pathname.startsWith('/admin');

  return (
    <div className="fixed bottom-6 right-6 z-[100] flex flex-col gap-2">
      <Link 
        href={isAdminPath ? "/" : "/admin/products"}
        className="flex items-center gap-2 bg-gray-900 text-white p-4 rounded-full shadow-2xl hover:scale-110 transition border-2 border-orange-500"
      >
        {isAdminPath ? <ShoppingBag size={20} /> : <LayoutDashboard size={20} />}
        <span className="font-bold text-xs pr-2">{isAdminPath ? "Store" : "Admin"}</span>
      </Link>
    </div>
  );
}