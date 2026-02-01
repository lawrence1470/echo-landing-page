"use client";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#0a0a0a] text-[#f8f9fa] noise-overlay relative overflow-hidden">
      {/* ── NAV ── */}
      <nav className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md bg-[#0a0a0a]/80 border-b border-white/5">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <span className="text-lg font-semibold tracking-tight">echo</span>
          <a
            href="#waitlist"
            className="text-sm px-5 py-2 rounded-full bg-white text-[#0a0a0a] font-medium hover:bg-white/90 transition-colors"
          >
            Get Early Access
          </a>
        </div>
      </nav>

      {/* ── HERO ── */}
      <section className="relative min-h-screen flex flex-col items-center justify-center px-6 pt-16">
        {/* Radial glow behind orb */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-white/[0.02] blur-[120px]" />

        {/* Orb */}
        <div className="orb w-32 h-32 rounded-full bg-gradient-to-br from-white/20 via-white/5 to-transparent border border-white/10 mb-12 relative z-10" />

        <h1 className="text-5xl md:text-7xl font-bold text-center max-w-3xl leading-tight relative z-10 animate-fade-in-up opacity-0">
          A voice diary that
          <br />
          <span className="text-white/40">talks back.</span>
        </h1>

        <p className="mt-6 text-lg md:text-xl text-white/50 text-center max-w-xl relative z-10 animate-fade-in-up opacity-0 delay-200">
          Echo is your AI accountability coach. Record your thoughts. Get
          challenged. Grow.
        </p>

        <div className="mt-10 flex gap-4 relative z-10 animate-fade-in-up opacity-0 delay-400">
          <a
            href="#waitlist"
            className="px-8 py-3.5 rounded-full bg-white text-[#0a0a0a] font-semibold text-sm hover:bg-white/90 transition-colors"
          >
            Join the Waitlist
          </a>
          <a
            href="#how-it-works"
            className="px-8 py-3.5 rounded-full border border-white/15 text-white/70 font-medium text-sm hover:border-white/30 hover:text-white transition-all"
          >
            Learn More
          </a>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-10 animate-fade-in opacity-0 delay-700">
          <div className="w-5 h-8 rounded-full border border-white/20 flex items-start justify-center p-1.5">
            <div className="w-1 h-2 rounded-full bg-white/40 animate-bounce" />
          </div>
        </div>
      </section>

      {/* ── THE PROBLEM ── */}
      <section className="py-32 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-sm font-mono uppercase tracking-widest text-white/30 mb-6">
            The problem
          </p>
          <h2 className="text-3xl md:text-5xl font-bold leading-tight">
            Journals collect dust.
            <br />
            <span className="text-white/30">Coaches cost thousands.</span>
          </h2>
          <p className="mt-8 text-lg text-white/40 max-w-2xl mx-auto leading-relaxed">
            You know you should reflect. You know self-awareness drives growth.
            But writing in a journal feels like talking to a wall. And a human
            coach isn&apos;t always there when you need one.
          </p>
        </div>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section id="how-it-works" className="py-32 px-6">
        <div className="max-w-5xl mx-auto">
          <p className="text-sm font-mono uppercase tracking-widest text-white/30 mb-6 text-center">
            How it works
          </p>
          <h2 className="text-3xl md:text-5xl font-bold text-center mb-20">
            Three steps. Zero excuses.
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                step: "01",
                title: "Speak your mind",
                description:
                  "Hit record. Talk about your day, your goals, your struggles. No prompts, no structure — just raw honesty.",
                icon: "🎙️",
              },
              {
                step: "02",
                title: "Get challenged",
                description:
                  "Echo's AI doesn't just listen. It asks the questions you need to hear — about patterns, blind spots, and what you're avoiding.",
                icon: "⚡",
              },
              {
                step: "03",
                title: "Track your growth",
                description:
                  "Watch your entries reveal patterns over time. Sentiment tracking, personality insights, and weekly reflections.",
                icon: "📈",
              },
            ].map((item) => (
              <div
                key={item.step}
                className="card-gradient rounded-2xl p-8 hover:border-white/15 transition-colors"
              >
                <span className="text-4xl mb-6 block">{item.icon}</span>
                <p className="font-mono text-xs text-white/25 mb-3">
                  {item.step}
                </p>
                <h3 className="text-xl font-semibold mb-3">{item.title}</h3>
                <p className="text-white/40 text-sm leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FEATURES ── */}
      <section className="py-32 px-6 border-t border-white/5">
        <div className="max-w-5xl mx-auto">
          <p className="text-sm font-mono uppercase tracking-widest text-white/30 mb-6 text-center">
            Features
          </p>
          <h2 className="text-3xl md:text-5xl font-bold text-center mb-20">
            Built for people who want
            <br />
            <span className="text-white/30">to actually grow.</span>
          </h2>

          <div className="grid md:grid-cols-2 gap-6">
            {[
              {
                title: "Voice-first journaling",
                description:
                  "Talk naturally. Echo transcribes and understands everything — no typing required.",
              },
              {
                title: "AI follow-up questions",
                description:
                  "Not \"How did that make you feel?\" — real questions that make you pause and think.",
              },
              {
                title: "Sentiment tracking",
                description:
                  "See how your emotional patterns evolve across entries and weeks.",
              },
              {
                title: "Personality insights",
                description:
                  "Big Five personality analysis that updates as Echo learns who you are.",
              },
              {
                title: "Weekly reflections",
                description:
                  "AI-generated summaries that connect dots you didn't see.",
              },
              {
                title: "Private by design",
                description:
                  "Your entries are yours. End-to-end encrypted and never used for training.",
              },
            ].map((feature) => (
              <div
                key={feature.title}
                className="card-gradient rounded-2xl p-8 hover:border-white/15 transition-colors"
              >
                <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                <p className="text-white/40 text-sm leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── QUOTE / PERSONALITY ── */}
      <section className="py-32 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <div className="orb w-16 h-16 rounded-full bg-gradient-to-br from-white/20 via-white/5 to-transparent border border-white/10 mx-auto mb-10" />
          <blockquote className="text-2xl md:text-3xl font-medium leading-relaxed text-white/80">
            &ldquo;You said you&apos;d start running three weeks ago. What
            changed between then and now — and be honest.&rdquo;
          </blockquote>
          <p className="mt-6 text-sm text-white/30 font-mono">
            — Echo, after your 4th entry
          </p>
        </div>
      </section>

      {/* ── WAITLIST CTA ── */}
      <section id="waitlist" className="py-32 px-6 border-t border-white/5">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">
            Ready to stop lying
            <br />
            to yourself?
          </h2>
          <p className="text-white/40 text-lg mb-10 max-w-lg mx-auto">
            Echo is launching soon on iOS. Join the waitlist and be the first to
            get a coach that won&apos;t let you off easy.
          </p>

          <form
            className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
            onSubmit={(e) => e.preventDefault()}
          >
            <input
              type="email"
              placeholder="your@email.com"
              className="flex-1 px-5 py-3.5 rounded-full bg-white/5 border border-white/10 text-white placeholder-white/25 text-sm focus:outline-none focus:border-white/30 transition-colors"
            />
            <button
              type="submit"
              className="px-8 py-3.5 rounded-full bg-white text-[#0a0a0a] font-semibold text-sm hover:bg-white/90 transition-colors whitespace-nowrap cursor-pointer"
            >
              Join Waitlist
            </button>
          </form>

          <p className="mt-4 text-xs text-white/20">
            No spam. Just launch updates.
          </p>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="py-12 px-6 border-t border-white/5">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <span className="text-sm font-semibold tracking-tight">echo</span>
          <p className="text-xs text-white/25">
            &copy; {new Date().getFullYear()} Echo. All rights reserved.
          </p>
        </div>
      </footer>
    </main>
  );
}
