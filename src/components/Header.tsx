export default function Header() {
  return (
    <header className="flex items-center justify-between border-b px-6 py-4">
      <h1 className="text-xl font-bold">Chanchal Jangid</h1>
      <nav className="flex gap-6 text-gray-600">
        <a href="#projects" className="hover:text-black">Projects</a>
        <a href="#contact" className="hover:text-black">Contact</a>
      </nav>
    </header>
  );
}