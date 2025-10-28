import React,{useState, useEffect} from 'react'
import NavBar from './components/navBar.jsx'
import { supabase } from './components/supabase/supabaseClient.js';
import Register from './components/auth/Register.jsx';
import Login from './components/auth/Login.jsx';
import Home from './components/home.jsx';
import { Routes, Route } from 'react-router-dom';
import AdminAddProduct from './components/AdminAddProduct.jsx';

const App = () => {
  const [user, setUser] = useState(null);

   useEffect(() => {
    const getUser = async () => {
      const { data } = await supabase.auth.getUser();
      setUser(data.user);
    };
    getUser();

    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });

    return () => listener.subscription.unsubscribe();
  }, []);


  return (
    <div>
      <NavBar user={user} setUser={setUser}/>
      <Routes>
        <Route path="/" element={<Home user={user} />} />
        <Route path="/login" element={<Login setUser={setUser}/>} />
        <Route path="/register" element={<Register />} />
        <Route path="/admin/add-product" element={<AdminAddProduct />} />
      </Routes>
    </div>
  )
}

export default App;
