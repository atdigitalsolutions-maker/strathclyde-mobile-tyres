import { useEffect } from "react";
import { Link } from "react-router-dom";
import { siteArticles } from "../../data/articles";
import { locationMicrosites } from "../../data/locations";

export default function GuidesHub() {
  useEffect(() => {
    document.title = "Mobile Tyre Services & UK Tyre Safety Guides | Your Mobile Tyres Croydon";
    const meta = document.querySelector('meta[name="description"]');
    if (meta) {
      meta.setAttribute("content", "Explore 24/7 emergency mobile tyre fitting, BSAU159 puncture repairs, locking wheel nut removal, and UK tyre tread law guides from Your Mobile Tyres Croydon.");
    }
  }, []);

  const featuredTowns = locationMicrosites.slice(0, 12);

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      <header className="sticky top-0 z-50 bg-zinc-950 text-white px-4 py-4 border-b border-zinc-800">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <Link to="/" className="font-extrabold text-xl">
            Your <span className="text-indigo-400">Mobile Tyres</span>
          </Link>
          <div className="flex items-center gap-4">
            <Link to="/areas" className="text-sm text-zinc-300 hover:text-white hidden sm:inline">
              100 Coverage Areas
            </Link>
            <a href="tel:02046346185" className="bg-indigo-600 hover:bg-indigo-500 text-white font-bold px-4 py-2 rounded-2xl text-sm">
              Call 24/7: 020 4634 6185
            </a>
          </div>
        </div>
      </header>

      <section className="bg-zinc-950 text-white py-14 px-4">
        <div className="max-w-6xl mx-auto">
          <span className="inline-block bg-indigo-600/20 text-indigo-300 border border-indigo-500/30 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider mb-4">
            Expert Advice &amp; Mobile Services
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold mb-4">
            Mobile Tyre Services &amp; UK Tyre Safety Guides
          </h1>
          <p className="text-zinc-300 max-w-2xl text-base sm:text-lg">
            In-depth guides on emergency mobile tyre replacement, British Standard puncture repairs, locking wheel nut extraction, and UK legal tyre requirements across Croydon, South London, and Surrey.
          </p>
        </div>
      </section>

      <main className="max-w-6xl mx-auto px-4 py-12">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {siteArticles.map((article) => (
            <article key={article.slug} className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm hover:shadow-md transition flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between text-xs mb-3">
                  <span className="bg-indigo-50 text-indigo-600 font-bold px-2.5 py-1 rounded-full">
                    {article.category}
                  </span>
                  <span className="text-gray-500">{article.readTime}</span>
                </div>
                <h2 className="text-xl font-bold mb-3 text-gray-900">
                  <Link to={`/guides/${article.slug}`} className="hover:text-indigo-600 transition">
                    {article.title}
                  </Link>
                </h2>
                <p className="text-gray-600 text-sm mb-5">{article.summary}</p>
              </div>
              <Link to={`/guides/${article.slug}`} className="text-indigo-600 hover:text-indigo-500 font-semibold text-sm inline-flex items-center">
                Read full guide -&gt;
              </Link>
            </article>
          ))}
        </div>

        <section className="bg-white border border-gray-200 rounded-2xl p-8">
          <h2 className="text-2xl font-bold mb-2">Local 24/7 Mobile Tyre Fitting Hubs</h2>
          <p className="text-gray-600 text-sm mb-6">
            Need immediate assistance? Select your nearest Croydon, South London, or Surrey location below:
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
            {featuredTowns.map((loc) => (
              <Link
                key={loc.slug}
                to={`/mobile-tyre-fitting-${loc.slug}`}
                className="bg-gray-50 hover:bg-indigo-50 border border-gray-200 px-3 py-2 rounded-xl text-sm text-gray-700 hover:text-indigo-600 font-medium transition"
              >
                {loc.name} ({loc.postcodes})
              </Link>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}