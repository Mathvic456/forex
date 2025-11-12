export function TrustBadges() {
  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 bg-background border-t border-b">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-2xl font-bold text-center mb-12">Trusted by Global Investors</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 items-center justify-center">
          {/* Certification Badges */}
          <div className="flex flex-col items-center gap-2">
            <div className="w-16 h-16 bg-secondary/10 rounded-lg flex items-center justify-center text-2xl font-bold text-secondary">
              ISO
            </div>
            <p className="text-sm font-semibold text-center">ISO 27001 Certified</p>
            <p className="text-xs text-muted-foreground text-center">Information Security</p>
          </div>

          <div className="flex flex-col items-center gap-2">
            <div className="w-16 h-16 bg-secondary/10 rounded-lg flex items-center justify-center text-2xl font-bold text-secondary">
              ✓
            </div>
            <p className="text-sm font-semibold text-center">FCA Registered</p>
            <p className="text-xs text-muted-foreground text-center">Financial Conduct</p>
          </div>

          <div className="flex flex-col items-center gap-2">
            <div className="w-16 h-16 bg-secondary/10 rounded-lg flex items-center justify-center text-2xl font-bold text-secondary">
              🔒
            </div>
            <p className="text-sm font-semibold text-center">SSL Encrypted</p>
            <p className="text-xs text-muted-foreground text-center">256-bit Encryption</p>
          </div>

          <div className="flex flex-col items-center gap-2">
            <div className="w-16 h-16 bg-secondary/10 rounded-lg flex items-center justify-center text-2xl font-bold text-secondary">
              💰
            </div>
            <p className="text-sm font-semibold text-center">$500M+ AUM</p>
            <p className="text-xs text-muted-foreground text-center">Assets Under Management</p>
          </div>

          <div className="flex flex-col items-center gap-2">
            <div className="w-16 h-16 bg-secondary/10 rounded-lg flex items-center justify-center text-2xl font-bold text-secondary">
              ⭐
            </div>
            <p className="text-sm font-semibold text-center">4.8/5 Rating</p>
            <p className="text-xs text-muted-foreground text-center">From 12,000+ Reviews</p>
          </div>
        </div>
      </div>
    </section>
  )
}
