export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-black">
      {/* No navigation here - admin has its own UI */}
      {children}
    </div>
  );
}