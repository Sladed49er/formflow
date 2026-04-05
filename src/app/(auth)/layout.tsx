export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-amber-50 via-white to-orange-50">
      <div className="w-full max-w-md">
        <div className="mb-8 text-center">
          <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-amber-500 text-white font-bold text-lg mb-3">
            FF
          </div>
          <h1 className="text-2xl font-bold text-gray-900">FormFlow</h1>
          <p className="text-sm text-gray-500 mt-1">ACORD Forms & Client Intake Platform</p>
        </div>
        {children}
      </div>
    </div>
  );
}
