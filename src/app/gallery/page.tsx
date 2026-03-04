import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Gallery | Helmio Helmet Sanitization",
  description: "See Helmio in action. View photos of our helmet sanitization pods and the exceptional results we deliver.",
};

export default function GalleryPage() {
  return (
    <div className="pt-10 pb-24 bg-helmio-offwhite min-h-screen">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h1 className="text-4xl md:text-5xl font-black text-helmio-accent mb-6">
            The <span className="text-helmio-cyan">Helmio</span> Gallery
          </h1>
          <p className="text-lg text-gray-600">
            A visual journey of our technology and the pristine helmets we restore.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {/* Placeholder Gallery Grid */}
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div 
              key={i} 
              className="bg-white rounded-3xl aspect-[4/3] flex items-center justify-center p-8 text-center border border-gray-100 shadow-sm hover:shadow-lg transition-all overflow-hidden group relative"
            >
              <div className="absolute inset-0 bg-helmio-cyan/5 mix-blend-multiply group-hover:bg-helmio-cyan/10 transition-colors"></div>
              
              <div className="relative z-10 flex flex-col items-center gap-4">
                <span className="text-6xl group-hover:scale-110 transition-transform duration-500">📸</span>
                <p className="font-bold text-helmio-accent text-sm uppercase tracking-wider">
                  Gallery Image {i}
                </p>
                <p className="text-xs text-gray-400">Placeholder for actual machine photos</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-20 text-center">
          <p className="text-gray-500 italic mb-6">More photos of our installations and sanitization process coming soon.</p>
          <a
            href="/#contact"
            className="inline-flex items-center gap-2 px-6 py-3 bg-helmio-accent text-helmio-white rounded-xl font-medium hover:bg-helmio-accent/90 transition-colors"
          >
            Request a Live Demo
            <span className="font-serif">→</span>
          </a>
        </div>
      </div>
    </div>
  );
}
