import React from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import { Container, Navbar, Nav, Button } from "react-bootstrap";
import { ContextProvider } from "./context/ContextProvider";
import EmployeeList from "./components/EmployeeList";
import CreateEmployee from "./components/CreateEmployee";

function App() {
  return (
    <ContextProvider>
      <BrowserRouter>
        <Navbar bg="dark" variant="dark" expand="lg" className="py-2">
          <Container fluid className="px-4">
            <Navbar.Brand as={Link} to="/" className="fw-semibold">
              Employee System
            </Navbar.Brand>
            <Nav className="ms-auto align-items-center gap-3">
              <Nav.Link as={Link} to="/" className="text-light">
                Home Directory
              </Nav.Link>
              <Button
                as={Link}
                to="/employee/create"
                variant="outline-secondary"
                size="sm"
                className="text-light border-secondary px-3"
              >
                + Create Employee
              </Button>
            </Nav>
          </Container>
        </Navbar>

        <Container fluid className="px-4">
          <Routes>
            <Route path="/" element={<EmployeeList />} />
            <Route path="/employee/create" element={<CreateEmployee />} />
          </Routes>
        </Container>
      </BrowserRouter>
    </ContextProvider>
  );
}

export default App;