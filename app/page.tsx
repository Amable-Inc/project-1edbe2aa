import Image from "next/image";

export default function Home() {
  const featuredShoes = [
    {
      id: 1,
      name: "Urban Runner Pro",
      price: "$189",
      image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&q=80",
      description: "Premium comfort meets street style"
    },
    {
      id: 2,
      name: "Elite Performance",
      price: "$229",
      image: "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=800&q=80",
      description: "Engineered for peak performance"
    },
    {
      id: 3,
      name: "Classic Heritage",
      price: "$159",
      image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=800&q=80",
      description: "Timeless design, modern comfort"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-black via-zinc-950 to-black">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-black/50 backdrop-blur-md border-b border-amber-500/10">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-amber-500">SoleVibe</h1>
          <div className="flex gap-8">
            <a href="#collection" className="text-zinc-300 hover:text-amber-500 transition-colors">Collection</a>
            <a href="#about" className="text-zinc-300 hover:text-amber-500 transition-colors">About</a>
            <a href="#contact" className="text-zinc-300 hover:text-amber-500 transition-colors">Contact</a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=1920&q=80"
            alt="Hero shoes"
            fill
            className="object-cover opacity-40"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent"></div>
        </div>
        
        <div className="relative z-10 text-center px-6 max-w-5xl">
          <h2 className="text-7xl md:text-8xl font-bold mb-6 text-white tracking-tight">
            Step Into
            <span className="block text-amber-500 drop-shadow-[0_0_30px_rgba(251,191,36,0.5)]">
              Excellence
            </span>
          </h2>
          <p className="text-xl md:text-2xl text-zinc-300 mb-12 max-w-2xl mx-auto">
            Discover premium footwear designed for those who refuse to compromise on style and comfort.
          </p>
          <div className="flex gap-6 justify-center flex-wrap">
            <button className="px-10 py-4 bg-amber-500 text-black font-bold text-lg rounded-2xl hover:bg-amber-400 transition-all shadow-[0_0_40px_rgba(251,191,36,0.3)] hover:shadow-[0_0_60px_rgba(251,191,36,0.5)]">
              Shop Now
            </button>
            <button className="px-10 py-4 bg-white/10 backdrop-blur-sm text-white font-bold text-lg rounded-2xl border-2 border-amber-500/30 hover:border-amber-500 transition-all">
              View Collection
            </button>
          </div>
        </div>
      </section>

      {/* Featured Collection */}
      <section id="collection" className="max-w-7xl mx-auto px-6 py-32">
        <div className="text-center mb-20">
          <h3 className="text-5xl md:text-6xl font-bold text-white mb-4">
            Featured Collection
          </h3>
          <p className="text-xl text-zinc-400">
            Curated selections for the modern trendsetter
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {featuredShoes.map((shoe) => (
            <div
              key={shoe.id}
              className="group bg-gradient-to-b from-zinc-900 to-zinc-950 rounded-3xl overflow-hidden border border-amber-500/10 hover:border-amber-500/30 transition-all duration-500 hover:shadow-[0_0_50px_rgba(251,191,36,0.2)]"
            >
              <div className="relative h-80 overflow-hidden">
                <Image
                  src={shoe.image}
                  alt={shoe.name}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 to-transparent"></div>
              </div>
              <div className="p-8">
                <h4 className="text-2xl font-bold text-white mb-2">
                  {shoe.name}
                </h4>
                <p className="text-zinc-400 mb-4">{shoe.description}</p>
                <div className="flex justify-between items-center">
                  <span className="text-3xl font-bold text-amber-500">
                    {shoe.price}
                  </span>
                  <button className="px-6 py-3 bg-amber-500/10 text-amber-500 font-semibold rounded-xl border border-amber-500/30 hover:bg-amber-500 hover:text-black transition-all">
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-5xl mx-auto px-6 py-32">
        <div className="bg-gradient-to-br from-amber-500/20 via-zinc-900 to-zinc-950 rounded-[3rem] p-16 border border-amber-500/20 shadow-[0_0_80px_rgba(251,191,36,0.15)] text-center">
          <h3 className="text-5xl md:text-6xl font-bold text-white mb-6">
            Join the Movement
          </h3>
          <p className="text-xl text-zinc-300 mb-10 max-w-2xl mx-auto">
            Subscribe to get exclusive access to new releases, special offers, and style inspiration.
          </p>
          <div className="flex gap-4 justify-center flex-wrap max-w-xl mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 min-w-[250px] px-6 py-4 bg-black/50 backdrop-blur-sm text-white rounded-2xl border border-amber-500/30 focus:border-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-500/50"
            />
            <button className="px-10 py-4 bg-amber-500 text-black font-bold rounded-2xl hover:bg-amber-400 transition-all shadow-[0_0_30px_rgba(251,191,36,0.3)]">
              Subscribe
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-amber-500/10 py-12">
        <div className="max-w-7xl mx-auto px-6 text-center text-zinc-500">
          <p>&copy; 2024 SoleVibe. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
