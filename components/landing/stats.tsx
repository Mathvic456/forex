"use client"

export function LandingStats() {
  return (
    <section id="stats" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="bg-primary text-primary-foreground rounded-lg p-12">
          <h2 className="text-3xl sm:text-4xl font-bold mb-12 text-center">Our Track Record</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <p className="text-4xl font-bold mb-2">18.5%</p>
              <p className="text-sm opacity-90">Average Annual Returns</p>
            </div>
            <div className="text-center">
              <p className="text-4xl font-bold mb-2">15 Yrs</p>
              <p className="text-sm opacity-90">Industry Experience</p>
            </div>
            <div className="text-center">
              <p className="text-4xl font-bold mb-2">99.9%</p>
              <p className="text-sm opacity-90">Platform Uptime</p>
            </div>
            <div className="text-center">
              <p className="text-4xl font-bold mb-2">$0</p>
              <p className="text-sm opacity-90">Hidden Fees</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
