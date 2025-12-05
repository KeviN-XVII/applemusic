import { Container, Row, Col } from "react-bootstrap";

const Novita = () => {
  return (
    <Container className="text-white py-3">
      <h1>Novità</h1>
      <hr className="border-white" />

      <Row className="g-4">
        <Col xs={6}>
          <p className="m-0 text-white-50" style={{ fontSize: "0.75rem" }}>
            NUOVA STAZIONE RADIO
          </p>
          <p className="m-0" style={{ fontSize: "1rem" }}>
            Rilassati, al resto pensiamo noi.
            <br />
            Ascolta Apple Music Chill
          </p>
        </Col>
        <Col xs={6}>
          <p className="m-0 text-white-50" style={{ fontSize: "0.75rem" }}>
            NUOVA STAZIONE RADIO
          </p>
          <p className="m-0" style={{ fontSize: "1rem" }}>
            Ecco la nuova casa
            <br />
            della musica latina
          </p>
        </Col>
      </Row>
      <div
        className="mt-3"
        style={{
          display: "flex",
          overflowX: "auto",
          gap: "1rem",
          paddingBottom: "1rem",
          scrollbarWidth: "none",
        }}
      >
        <div
          style={{
            minWidth: "320px",
            backgroundColor: "#1c1c1c",
            borderRadius: "16px",
            overflow: "hidden",
          }}
        >
          <img
            src="/src/assets/images/1a.png"
            alt="Chill"
            style={{ width: "100%", display: "block" }}
          />
        </div>
        <div
          style={{
            minWidth: "320px",
            backgroundColor: "#1c1c1c",
            borderRadius: "16px",
            overflow: "hidden",
          }}
        >
          <img
            src="/src/assets/images/1b.png"
            alt="Musica Latina"
            style={{ width: "100%", display: "block" }}
          />
        </div>
        <div
          style={{
            minWidth: "320px",
            backgroundColor: "#1c1c1c",
            borderRadius: "16px",
            overflow: "hidden",
          }}
        >
          <img
            src="/src/assets/images/1c.png"
            alt="extra"
            style={{ width: "100%", display: "block" }}
          />
        </div>
      </div>
    </Container>
  );
};

export default Novita;
