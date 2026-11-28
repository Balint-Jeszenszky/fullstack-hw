import { Container } from "react-bootstrap"
import { BrowserRouter, Route, Routes } from "react-router-dom"
import HomePage from "./pages/HomePage"
import MainNavbar from "./components/MainNavbar"
import SensorPage from "./pages/sensors/SensorPage"
import SensorReadingsPage from "./pages/sensor-readings/SensorReadingsPage"
import AlertsPage from "./pages/alerts/AlertsPage"

function App() {

  return (
    <BrowserRouter>
      <MainNavbar />

      <Container>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/sensors" element={<SensorPage />} />
          <Route path="/sensors/:id" element={<SensorReadingsPage />} />
          <Route path="/alerts" element={<AlertsPage />} />
        </Routes>
      </Container>
    </BrowserRouter>
  )
}

export default App
