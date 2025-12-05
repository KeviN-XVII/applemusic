import { Nav } from "react-bootstrap";
const AppleNav = () => {
  return (
    <div
      className="p-3 text-white flex-grow-1 border-end border-secondary"
      style={{
        width: "250px",
        height: "100vh",
        backgroundColor: "#252526",
        left: 0,
        top: 0,
      }}
    >
      <img
        src="/src/assets/logos/music.svg"
        alt="Apple Music"
        className="mb-4 d-block fs-4 logo"
        style={{ width: "120px" }}
      />

      <Nav className="flex-column gap-2">
        <Nav.Link href="#" className="text-white-50 sidebar-link">
          <i className="bi bi-search me-2" style={{ color: "#FA586A" }}></i>
          Cerca
        </Nav.Link>

        <Nav.Link href="#" className="text-white sidebar-link">
          <i
            className="fs-5 bi bi-house-door me-2"
            style={{ color: "#FA586A" }}
          ></i>
          Home
        </Nav.Link>

        <Nav.Link href="#" className="text-white-50 sidebar-link">
          <i
            className="fs-5 bi bi-border-all me-2"
            style={{ color: "#FA586A" }}
          ></i>
          Novità
        </Nav.Link>

        <Nav.Link href="#" className="text-white-50 sidebar-link">
          <i
            className="fs-5 bi bi-broadcast me-2"
            style={{ color: "#FA586A" }}
          ></i>
          Radio
        </Nav.Link>
      </Nav>
    </div>
  );
};

export default AppleNav;
