import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./Pages/Home";
import About from "./Pages/About";
import Projects from "./Pages/Projects";
import Layout from "./Layout";
import "./style.css"
import { HandlerProvider } from "./Context/HandlerContext";
export default function App() {
  return (
    <>
      <HandlerProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Layout />} >
              <Route index element={<Home />} />
              <Route path="about" element={<About/>} />
              <Route path="projects" element={<Projects/>} />
            </Route>
          </Routes>
        </BrowserRouter>
      </HandlerProvider>
    </>
  )
}