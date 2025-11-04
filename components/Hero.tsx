export default function Hero() {
  return (
    <section className="relative bg-gradient-to-br from-primary to-blue-900 text-white pt-32 pb-16">
      <div className="container-custom">
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            Car Auctions With Shipping Service
          </h1>
          <p className="text-lg md:text-xl mb-8 text-gray-200">
            Bidding, buying and shipping American automobiles has never been so fast and easy.
            Home delivery and custom clearance for European destinations.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a href="#search" className="bg-white text-primary px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
              Browse Auctions
            </a>
            <a href="/how-it-works" className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-primary transition-colors">
              How It Works
            </a>
          </div>
        </div>
      </div>

      {/* Decorative elements */}
      <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-white to-transparent"></div>
    </section>
  );
}
