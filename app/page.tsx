export default function Page() {
  const checkoutUrl = process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || '#'

  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">

      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 pt-24 pb-20 text-center">
        <span className="inline-block bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-semibold px-3 py-1 rounded-full mb-6 uppercase tracking-widest">
          Subscription Retention
        </span>
        <h1 className="text-4xl md:text-5xl font-bold text-white leading-tight mb-5">
          Stop Churn Before It Happens
        </h1>
        <p className="text-lg text-[#8b949e] max-w-xl mx-auto mb-8">
          Our bot watches your usage signals, scores churn risk in real time, and fires personalized email/SMS retention offers automatically — before your customers ever hit cancel.
        </p>
        <a
          href={checkoutUrl}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-3 rounded-lg text-base transition-colors"
        >
          Start Saving Subscribers — $17/mo
        </a>
        <p className="mt-4 text-sm text-[#8b949e]">No credit card required to connect. Cancel anytime.</p>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
          {[
            { title: 'Webhook Integration', body: 'Connect Stripe, Paddle, or any subscription platform in minutes via webhooks.' },
            { title: 'ML Churn Scoring', body: 'Usage patterns are scored continuously. High-risk accounts are flagged instantly.' },
            { title: 'Auto Interventions', body: 'Personalized email and SMS campaigns fire automatically when risk crosses your threshold.' },
          ].map((f) => (
            <div key={f.title} className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
              <h3 className="text-white font-semibold mb-2">{f.title}</h3>
              <p className="text-sm text-[#8b949e]">{f.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-sm mx-auto px-6 pb-20">
        <div className="bg-[#161b22] border border-[#58a6ff] rounded-2xl p-8 text-center">
          <p className="text-[#58a6ff] text-sm font-semibold uppercase tracking-widest mb-2">Single Plan</p>
          <p className="text-5xl font-bold text-white mb-1">$17</p>
          <p className="text-[#8b949e] text-sm mb-6">per month</p>
          <ul className="text-sm text-[#c9d1d9] space-y-3 mb-8 text-left">
            {[
              'Unlimited webhook events',
              'Real-time churn risk scoring',
              'Email + SMS interventions',
              'Customizable offer templates',
              'Dashboard & retention analytics',
              'Priority support',
            ].map((item) => (
              <li key={item} className="flex items-center gap-2">
                <span className="text-[#58a6ff] font-bold">✓</span> {item}
              </li>
            ))}
          </ul>
          <a
            href={checkoutUrl}
            className="block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-6 py-3 rounded-lg transition-colors"
          >
            Get Started
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-10">Frequently Asked Questions</h2>
        <div className="space-y-6">
          {[
            {
              q: 'How does it detect churn risk?',
              a: 'The bot ingests usage events from your subscription platform via webhooks and applies a scoring model that weighs login frequency, feature engagement, support tickets, and billing history to produce a real-time health score per customer.',
            },
            {
              q: 'Which platforms are supported?',
              a: 'Any platform that can send webhooks — including Stripe, Paddle, Chargebee, and custom billing systems. Setup takes under 10 minutes with our guided integration wizard.',
            },
            {
              q: 'Can I customize the retention offers?',
              a: 'Yes. You control the offer templates, discount amounts, and the risk-score threshold that triggers each campaign. A/B testing is built in so you can optimize over time.',
            },
          ].map(({ q, a }) => (
            <div key={q} className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
              <h3 className="text-white font-semibold mb-2">{q}</h3>
              <p className="text-sm text-[#8b949e]">{a}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="border-t border-[#30363d] text-center py-6 text-xs text-[#8b949e]">
        © {new Date().getFullYear()} Churn Intervention Bot. All rights reserved.
      </footer>
    </main>
  )
}
