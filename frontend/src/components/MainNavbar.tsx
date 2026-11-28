import { Container, Nav, Navbar } from "react-bootstrap"
import { Link } from "react-router-dom"

function MainNavbar() {

  return (
    <Navbar bg="dark" variant="dark" expand="md" className="mb-4">
      <Container>
        <Navbar.Brand as={Link} to="/">IoT Monitoring Dashboard</Navbar.Brand>
        <Navbar.Toggle aria-controls="main-navbar" />
        <Navbar.Collapse id="main-navbar">
          <Nav className="ms-auto">
            <Nav.Link as={Link} to="/">Home</Nav.Link>
            <Nav.Link as={Link} to="/sensors">Sensors</Nav.Link>
            <Nav.Link as={Link} to="/alerts">Alerts</Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  )
}

export default MainNavbar
