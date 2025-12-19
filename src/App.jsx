import { BrowserRouter, Routes, Route } from "react-router-dom"
import MainLayout from "./layouts/Mainlayout"
import Home from "./pages/Home"
import Login from "./pages/Login"
import About from "./pages/Aboutus"

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/about" element={<About />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
