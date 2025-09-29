import React from 'react';
import { NavLink } from 'react-router-dom';
import Logo from './Logo';

export default function NavBar() {
  return (
    <header className="nav">
      <Logo />
      <nav className="nav-links">
        <NavLink to="/" end>Home</NavLink>
        <NavLink to="/about">About</NavLink>
        <NavLink to="/projects">Projects</NavLink>
        <NavLink to="/services">Services</NavLink>
        <NavLink to="/contact">Contact</NavLink>
      </nav>
    </header>
  );
}
