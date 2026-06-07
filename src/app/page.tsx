export default function Home() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-gradient-to-br from-amber-50 to-orange-100">
      <div className="text-center space-y-6">
        <h1 className="text-5xl font-bold text-amber-900">CafeConnect</h1>
        <p className="text-xl text-amber-700">Loyalty program for independent coffee shops</p>
        <button className="px-8 py-3 bg-amber-600 text-white rounded-xl hover:bg-amber-700">
          Get Started
        </button>
      </div>
    </main>
  );
}
