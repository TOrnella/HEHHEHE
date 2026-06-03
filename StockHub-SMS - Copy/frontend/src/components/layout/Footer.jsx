import { Box } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-ink text-cream/70 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Box className="w-5 h-5 text-rust" />
            <span className="font-semibold text-cream">StockHub SMS</span>
          </div>
          <p className="text-sm text-center">
            &copy; {new Date().getFullYear()} StockHub Ltd, Kigali, Rwanda. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
