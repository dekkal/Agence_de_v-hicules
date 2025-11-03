import Header from "./Commun/Header";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./Frontend/Home";
import NosVeicules from "./Frontend/NosVeicules";
import Tarifs from "./Frontend/Tarifs";
import Reservation from "./Frontend/Reservation";
import Contact from "./Frontend/contact";
import Register from "./Frontend/Register";
import Login from "./Frontend/Login";
import 'bootstrap/dist/css/bootstrap.min.css';
import "bootstrap/dist/js/bootstrap.bundle.min.js";
function App() {
  return (
    <BrowserRouter>
  
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/NosVeicules" element={<NosVeicules />} />
        <Route path="/Tarifs" element={< Tarifs/>} />
        <Route path="/Reservation" element={<Reservation/>}  />
        <Route path="/contact" element={<Contact/>}  />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;






