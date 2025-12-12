import { Container, Nav, Navbar } from "react-bootstrap";
import { Link } from "react-router-dom";
import "../pages/Navbar.css";

export default function NavbarComponent() {
  return (
    <div className="floating-navbar">
      <Navbar expand="lg" className="rounded-nav">
        <Container className="nav-inner">
          <Navbar.Brand className="logo">SecuNet</Navbar.Brand>

          <Navbar.Toggle />

          <Navbar.Collapse className="justify-content-center">
            <Nav className="nav-links">
              <Link to="/">Home</Link>
              <Link to="/services">Services</Link>
              <Link to="/blog">Dashboard</Link>
              <Link to="/about">About</Link>
            </Nav>
          </Navbar.Collapse>

          <div className="nav-buttons">
            <Link to="/login" className="login-btn">Login</Link>
            <Link to="/signup" className="signup-btn">Signup</Link>
          </div>
        </Container>
      </Navbar>
    </div>
  );
}
