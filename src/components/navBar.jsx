import React from 'react';
import { supabase } from './supabase/supabaseClient';
import { Link } from 'react-router-dom';

const NavBar = ({ user, setUser }) => {
  const handleLogout = async () => {
    await supabase.auth.signOut();
    setUser(null);
  };

  return (
    <header className="navbar card">
      <h1>Shopping App Admin</h1>
      <div className="nav-actions">
        {user ? (
          <>
            <Link to="/"><button className="ghost">Home</button></Link>
            <Link to="/admin/add-product"><button className="ghost">Add Product</button></Link>
            <button className="primary" onClick={handleLogout}>Logout</button>
          </>
        ) : (
          <>
            <Link to="/register"><button className="ghost">Register</button></Link>
            <Link to="/login"><button className="primary">Login</button></Link>
          </>
        )}
      </div>
    </header>
  );
};

export default NavBar;
