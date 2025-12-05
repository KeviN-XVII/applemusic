import { Navbar, Container, Form } from "react-bootstrap";

const Barlg = () => {
  return (
    <>
      <Navbar bg="dark" variant="dark" className="d-none d-lg-flex py-2 px-4">
        <Container
          fluid
          className="d-flex justify-content-between align-items-center"
        >
          <div className="d-flex align-items-center gap-3 text-white-50 fs-4">
            <i className="bi bi-shuffle"></i>
            <i className="bi bi-skip-backward-fill"></i>
            <i className="bi bi-play-fill"></i>
            <i className="bi bi-skip-forward-fill"></i>
            <i className="bi bi-arrow-repeat"></i>
          </div>
          <div
            className="px-5 py-1 rounded text-center text-white-50 fs-4"
            style={{ width: "250px", backgroundColor: "#4D4D4D" }}
          >
            <i className="bi bi-apple"></i>
          </div>
          <div className="d-flex align-items-center gap-4">
            <div className="d-flex align-items-center gap-2 text-white-50">
              <i className="bi bi-volume-up-fill fs-5"></i>
              {/* fai un forum range grigio e il pallino blu deve essere grigio*/}
              <Form.Range
                style={{ width: "100px", backgroundColor: "#4D4D4D" }}
              />
            </div>
            <button className="btn btn-danger fw-semibold d-flex align-items-center">
              <i className="bi bi-person-fill me-1"></i>
              Accedi
            </button>
          </div>
        </Container>
      </Navbar>
    </>
  );
};
export default Barlg;
