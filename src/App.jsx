import { BrowserRouter, Routes, Route } from "react-router-dom"
import MainLayout from "./layouts/Mainlayout"
import Home from "./pages/Home"
import Login from "./pages/Login"
import About from "./pages/Aboutus"
import Sustain from "./pages/Sustain"
import Contactus from "./pages/Contactus"
import PasswordGate from "./hidden/PasswordGate"
import Secret from "./hidden/Secret"
import GameModeSelect from "./hidden/GameModeSelect"
import Playai from "./hidden/Playai"

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/sustain" element={<Sustain />} />
          <Route path="/contact" element={<Contactus />} />
        </Route>

        <Route path="/login" element={<Login />} />
        <Route path="/secretcode" element={<PasswordGate />} />
        <Route path="/x9f1" element={<Secret />} />
        <Route path="/x9f2" element={<GameModeSelect />} />
        <Route path="/ai12" element={<Playai />} />
      </Routes>
    </BrowserRouter>
  )
}
