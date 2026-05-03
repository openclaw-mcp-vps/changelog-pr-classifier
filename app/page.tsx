export default function Home() {
  return (
    <main className="max-w-3xl mx-auto px-6 py-20">
      {/* Hero */}
      <section className="text-center mb-24">
        <span className="inline-block bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-medium px-3 py-1 rounded-full mb-6 uppercase tracking-widest">
          Changelog Automation
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-5">
          Auto-categorize PRs for<br />
          <span className="text-[#58a6ff]">changelog generation</span>
        </h1>
        <p className="text-[#8b949e] text-lg max-w-xl mx-auto mb-8">
          Connect your GitHub repos and let AI classify every pull request as a feature, fix, or breaking change — so your changelogs write themselves.
        </p>
        <a
          href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-semibold px-8 py-3 rounded-lg transition-colors text-base"
        >
          Get Started — $12/mo
        </a>
        <p className="text-[#8b949e] text-sm mt-4">No credit card required to try. Cancel anytime.</p>
      </section>

      {/* How it works */}
      <section className="mb-24">
        <h2 className="text-xl font-semibold text-white text-center mb-10">How it works</h2>
        <div className="grid sm:grid-cols-3 gap-6">
          {[
            { step: '01', title: 'Connect GitHub', desc: 'Authenticate with GitHub and select the repositories you want to monitor.' },
            { step: '02', title: 'AI Classifies PRs', desc: 'Every merged PR is analyzed by OpenAI and tagged as feature, fix, or breaking change.' },
            { step: '03', title: 'Export Changelog', desc: 'Review AI suggestions, override if needed, and export a clean changelog in seconds.' }
          ].map(({ step, title, desc }) => (
            <div key={step} className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
              <div className="text-[#58a6ff] text-xs font-bold tracking-widest mb-3">{step}</div>
              <h3 className="text-white font-semibold mb-2">{title}</h3>
              <p className="text-[#8b949e] text-sm leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="mb-24" id="pricing">
        <h2 className="text-xl font-semibold text-white text-center mb-10">Simple pricing</h2>
        <div className="max-w-sm mx-auto bg-[#161b22] border border-[#58a6ff] rounded-2xl p-8 text-center">
          <div className="text-[#58a6ff] text-sm font-semibold uppercase tracking-widest mb-2">Pro</div>
          <div className="text-5xl font-bold text-white mb-1">$12</div>
          <div className="text-[#8b949e] text-sm mb-6">per month</div>
          <ul className="text-left space-y-3 mb-8">
            {[
              'Unlimited repositories',
              'AI classification on every PR',
              'Manual override & editing',
              'Markdown & JSON export',
              'GitHub webhook integration',
              'Priority support'
            ].map((f) => (
              <li key={f} className="flex items-center gap-3 text-sm text-[#c9d1d9]">
                <span className="text-[#58a6ff] font-bold">✓</span>{f}
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-semibold py-3 rounded-lg transition-colors text-sm"
          >
            Start for $12/mo
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="mb-16" id="faq">
        <h2 className="text-xl font-semibold text-white text-center mb-10">FAQ</h2>
        <div className="space-y-6">
          {[
            {
              q: 'How does the AI classify pull requests?',
              a: 'We send the PR title, description, and diff summary to OpenAI. The model returns a category (feature, fix, or breaking change) along with a short explanation you can review and override.'
            },
            {
              q: 'Which GitHub plans are supported?',
              a: 'Any GitHub account — personal, organization, or enterprise — works via GitHub OAuth and webhooks. Both public and private repositories are supported.'
            },
            {
              q: 'Can I edit or override the AI suggestions?',
              a: 'Yes. Every classification comes with a manual override UI. You stay in full control before exporting your changelog.'
            }
          ].map(({ q, a }) => (
            <div key={q} className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
              <h3 className="text-white font-semibold mb-2 text-sm">{q}</h3>
              <p className="text-[#8b949e] text-sm leading-relaxed">{a}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="text-center text-[#8b949e] text-xs border-t border-[#30363d] pt-8">
        &copy; {new Date().getFullYear()} Changelog PR Classifier. All rights reserved.
      </footer>
    </main>
  )
}
