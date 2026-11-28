import { Container } from "react-bootstrap"
import { BrowserRouter, Route, Routes } from "react-router-dom"
import HomePage from "./pages/HomePage"
import MainNavbar from "./components/navbar"

function App() {

  return (
    <BrowserRouter>
      <MainNavbar />

      <Container>
        <Routes>
          <Route path="/" element={<HomePage />} />
        </Routes>
      </Container>
    </BrowserRouter>
  )
}

export default App
