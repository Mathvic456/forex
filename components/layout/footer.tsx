export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="font-bold mb-4">ForexElite</h3>
            <p className="text-sm opacity-90">Professional forex investment management for discerning investors.</p>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Platform</h4>
            <ul className="space-y-2 text-sm opacity-90">
              <li>
                <a href="/dashboard" className="hover:opacity-100 transition">
                  Dashboard
                </a>
              </li>
              <li>
                <a href="/dashboard" className="hover:opacity-100 transition">
                  Portfolio
                </a>
              </li>
              <li>
                <a href="/dashboard" className="hover:opacity-100 transition">
                  Deposit
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Company</h4>
            <ul className="space-y-2 text-sm opacity-90">
              <li>
                <a href="/footer/about" className="hover:opacity-100 transition">
                  About
                </a>
              </li>
              <li>
                <a href="/footer/contact" className="hover:opacity-100 transition">
                  Contact
                </a>
              </li>
              <li>
                <a href="#" className="hover:opacity-100 transition">
                  Compliance
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Legal</h4>
            <ul className="space-y-2 text-sm opacity-90">
              <li>
                <a href="/footer/terms" className="hover:opacity-100 transition">
                  Terms
                </a>
              </li>
              <li>
                <a href="/footer/privacy" className="hover:opacity-100 transition">
                  Privacy
                </a>
              </li>
              <li>
                <a href="#" className="hover:opacity-100 transition">
                  Disclaimer
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-primary-foreground/20 pt-8 text-center text-sm opacity-90">
          <p>&copy; 2025 ForexElite. All rights reserved. This is a demonstration platform.</p>
        </div>
      </div>
    </footer>
  )
}
