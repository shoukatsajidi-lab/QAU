export default function Header() {
  return (
    <header className="bg-white shadow-sm">
      <div className="container flex items-center justify-between py-6">
        <div>
          <h1 className="text-3xl font-bold text-blue-900">Centre of Excellence in Gender Studies</h1>
          <p className="text-gray-600">Quaid-i-Azam University Islamabad</p>
        </div>
        <nav className="hidden md:flex gap-8">
          <a href="#">Home</a><a href="#">About</a><a href="#">Programs</a>
          <a href="#">Research</a><a href="#">Faculty</a><a href="#">Contact</a>
        </nav>
      </div>
    </header>
  );
}
