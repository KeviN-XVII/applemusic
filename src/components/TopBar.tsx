import { Navbar, Container, Nav, Offcanvas, Row, Col } from "react-bootstrap";

const TopBar = () => {
  return (
    <>
      <Navbar bg="dark" variant="dark" expand={false} className="py-2">
        <Container fluid className="justify-content-evenly">
          <Row className="w-100 align-items-center">
            {/* COLONNA SINISTRA - Hamburger */}
            <Col xs={4} className="d-flex">
              <Navbar.Toggle
                aria-controls="offcanvasNavbar"
                className="border-0 p-0"
              >
                <i className="bi bi-list fs-1" style={{ color: "#ff4f58" }}></i>
              </Navbar.Toggle>
            </Col>
            <Col xs={4} className="text-center">
              <Navbar.Brand href="#">
                <img
                  src="/src/assets/logos/music.svg"
                  alt="logo"
                  className="logo mb-2"
                  style={{ width: "70px" }}
                />
              </Navbar.Brand>
            </Col>
            <Col xs={4} className="d-flex justify-content-end">
              <Nav.Link className="text-danger fw-bold">Accedi</Nav.Link>
            </Col>
          </Row>
          <Navbar.Offcanvas
            id="offcanvasNavbar"
            aria-labelledby="offcanvasNavbarLabel"
            placement="start"
            className="bg-dark text-light"
          >
            <Offcanvas.Header closeButton closeVariant="white">
              <img
                src="/src/assets/logos/music.svg"
                alt="logo"
                className="logo m-2"
                style={{ width: "120px" }}
              />
            </Offcanvas.Header>

            <Offcanvas.Body>
              <Nav className="flex-column gap-2">
                <Nav.Link className="text-light">
                  <i
                    className="fs-4 bi bi-search me-2"
                    style={{ color: "#ff4f58" }}
                  ></i>{" "}
                  Cerca
                </Nav.Link>
                <Nav.Link className="text-light">
                  <i
                    className="fs-4 bi bi-house-door me-2"
                    style={{ color: "#ff4f58" }}
                  ></i>{" "}
                  Home
                </Nav.Link>
                <Nav.Link className="text-light">
                  <i
                    className="fs-4 bi bi-grid me-2"
                    style={{ color: "#ff4f58" }}
                  ></i>{" "}
                  Novità
                </Nav.Link>
                <Nav.Link className="text-light">
                  <i
                    className="fs-4 bi bi-broadcast me-2"
                    style={{ color: "#ff4f58" }}
                  ></i>{" "}
                  Radio
                </Nav.Link>
              </Nav>
            </Offcanvas.Body>
          </Navbar.Offcanvas>
        </Container>
      </Navbar>
    </>
  );
};

export default TopBar;
