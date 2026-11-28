import { Container } from "react-bootstrap"
import { BrowserRouter, Route, Routes } from "react-router-dom"
import HomePage from "./pages/HomePage"
import MainNavbar from "./components/navbar"
import SensorPage from "./pages/sensors/SensorPage"

function App() {

  return (
    <BrowserRouter>
      <MainNavbar />

      <Container>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/sensors" element={<SensorPage />} />
        </Routes>
      </Container>
    </BrowserRouter>
  )
}

export default App
