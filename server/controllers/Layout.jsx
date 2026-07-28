import { Outlet, NavLink } from 'react-router-dom';
import { Home, BotMessageSquare, ImageIcon, GalleryHorizontal, Settings, LifeBuoy } from 'lucide-react';
import heroImg from '../assets/hero.png';

const navLinks = [
  { icon: <Home />, name: 'Dashboard', path: '/dashboard' },
  { icon: <BotMessageSquare />, name: 'AI Tools', path: '/tools' },
  { icon: <GalleryHorizontal />, name: 'Community', path: '/community' },
];

const bottomLinks = [
  { icon: <LifeBuoy />, name: 'Support', path: '/support' },
  { icon: <Settings />, name: 'Settings', path: '/settings' },
];

export default function Layout() {
  return (
    <div className="app-layout">
      <aside className="sidebar">
        <div className="sidebar-header">
          <img src={heroImg} alt="EasyPrompt Logo" className="sidebar-logo" />
          <span>EasyPrompt</span>
        </div>
        <nav className="sidebar-nav">
          {navLinks.map((link) => (
            <NavLink to={link.path} key={link.name} className="nav-item">
              {link.icon}
              <span>{link.name}</span>
            </NavLink>
          ))}
        </nav>
        <div className="sidebar-footer">
          {bottomLinks.map((link) => (
            <NavLink to={link.path} key={link.name} className="nav-item">
              {link.icon}
              <span>{link.name}</span>
            </NavLink>
          ))}
          <div className="user-profile">
            <img src="https://i.pravatar.cc/40" alt="User Avatar" />
            <span>Jane Doe</span>
          </div>
        </div>
      </aside>
      <main className="main-content">
        <Outlet />
      </main>
    </div>
  );
}