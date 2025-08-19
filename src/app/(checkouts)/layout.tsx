export default function CheckoutLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="min-h-screen flex flex-col">
        {/* Simple header with just logo/brand */}
        <header className="bg-white shadow-sm border-b">
          <div className="max-w-4xl mx-auto px-4 py-4">
            <div className="flex items-center justify-between">
              <div className="text-xl font-bold text-gray-900">
                Your Brand
              </div>
              <div className="text-sm text-gray-500">
                Secure Checkout
              </div>
            </div>
          </div>
        </header>

        {/* Main content */}
        <main className="flex-1">
          {children}
        </main>

        {/* Simple footer */}
        <footer className="bg-white border-t mt-auto">
          <div className="max-w-4xl mx-auto px-4 py-6">
            <div className="text-center text-sm text-gray-500">
              <p>© 2025 Your Brand. All rights reserved.</p>
              <div className="mt-2 flex justify-center space-x-4">
                <span>Privacy Policy</span>
                <span>Terms of Service</span>
                <span>Contact</span>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
