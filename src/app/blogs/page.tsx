import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Blogs & Insights | Helmio",
  description: "Learn about helmet hygiene, riding safety, and the science behind medical-grade UV-C sanitization.",
};

export default function BlogsPage() {
  const blogs = [
    {
      title: "The Hidden Dangers Inside Your Helmet",
      excerpt: "Why typical helmet sprays aren't enough to kill the bacteria causing scalp itch and hair fall.",
      date: "Oct 24, 2026",
      category: "Hygiene"
    },
    {
      title: "How UV-C Technology is Changing Helmet Care",
      excerpt: "Deep dive into the science of medical-grade sterilization and how Helmio applies it to your everyday ride.",
      date: "Oct 12, 2026",
      category: "Technology"
    },
    {
      title: "Why Start a Helmio Sanitization Franchise?",
      excerpt: "An inside look at the lucrative business of automated helmet care and typical ROI metrics.",
      date: "Sep 28, 2026",
      category: "Business"
    }
  ];

  return (
    <div className="pt-10 pb-24 bg-white min-h-screen">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h1 className="text-4xl md:text-5xl font-black text-helmio-accent mb-6">
            Insights & <span className="text-helmio-cyan">Articles</span>
          </h1>
          <p className="text-lg text-gray-600">
            Read up on helmet hygiene, riding safety, and the technology powering Helmio.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {blogs.map((blog, i) => (
            <article 
              key={i} 
              className="bg-white rounded-[2rem] p-8 border border-gray-100 shadow-xl shadow-gray-200/40 hover:shadow-2xl hover:border-helmio-cyan/30 transition-all flex flex-col h-full group"
            >
              <div className="flex justify-between items-center mb-6">
                <span className="px-3 py-1 bg-helmio-cyan/10 text-helmio-cyan-dark text-xs font-bold uppercase tracking-wider rounded-lg">
                  {blog.category}
                </span>
                <span className="text-xs text-gray-400 font-medium">
                  {blog.date}
                </span>
              </div>
              
              <h2 className="text-2xl font-bold text-helmio-accent mb-4 group-hover:text-helmio-cyan transition-colors line-clamp-2">
                {blog.title}
              </h2>
              
              <p className="text-gray-600 mb-8 flex-grow">
                {blog.excerpt}
              </p>
              
              <div className="pt-4 border-t border-gray-100 mt-auto">
                <button className="text-helmio-accent font-bold text-sm inline-flex items-center gap-1 group-hover:text-helmio-cyan transition-colors">
                  Read Article
                  <span className="font-serif group-hover:translate-x-1 transition-transform">→</span>
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
