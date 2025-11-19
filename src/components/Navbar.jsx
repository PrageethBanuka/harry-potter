import { Link, NavLink } from 'react-router-dom';

function Navbar() {
  const linkBase = 'hover:text-white transition';
  const active = 'text-white';
  return (
    <header className="fixed top-0 left-0 right-0 z-40 bg-[#00001B]">
      <div className="container mx-auto px-6 lg:px-12 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link to="/" className="w-12 h-12 rounded-full bg-linear-to-br from-yellow-400 via-orange-400 to-yellow-500 shadow-lg flex items-center justify-center text-black font-bold font-medieval">WS</Link>
          <div className="text-white font-semibold tracking-wide font-medieval">Wizarding Spellcaster</div>
        </div>
        <nav className="hidden md:flex items-center gap-6 text-sm text-gray-300">
          <NavLink to="/" className={({ isActive }) => `${linkBase} ${isActive ? active : ''}`}>Home</NavLink>
          <NavLink to="/houses" className={({ isActive }) => `${linkBase} ${isActive ? active : ''}`}>Houses</NavLink>
          <NavLink to="/wands" className={({ isActive }) => `${linkBase} ${isActive ? active : ''}`}>Wands</NavLink>
          <NavLink to="/spells" className={({ isActive }) => `${linkBase} ${isActive ? active : ''}`}>Spell Library</NavLink>
          <NavLink to="/sorting" className={({ isActive }) => `px-4 py-2 rounded-md border border-transparent btn-ghost ${linkBase} ${isActive ? 'border-gold text-white' : ''}`}>Sorting Ceremony</NavLink>
        </nav>
        <div className="md:hidden text-gray-300">☰</div>
      </div>
    </header>
  );
}

export default Navbar;