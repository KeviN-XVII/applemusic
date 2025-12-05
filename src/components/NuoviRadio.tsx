import { Container, Row, Col } from "react-bootstrap";
import CardRadio from "./CardRadio";

const NuoviRadio = () => {
  return (
    <Container className="text-white py-3">
      <Row className="mb-3">
        <Col
          xs={12}
          className="d-flex justify-content-between align-items-center"
        >
          <h2 className="text-white m-0 fs-5">Nuovi episodi radio</h2>
        </Col>
      </Row>
      <Row
        className="flex-nowrap overflow-auto"
        style={{
          gap: "1.2rem",
          paddingBottom: "0.5rem",
          scrollbarWidth: "none",
        }}
      >
        <Col xs="auto">
          <CardRadio
            imageSrc="/src/assets/images/2a.png"
            altText="episodio 1"
            text="Pròlogo con Abuelo"
          />
        </Col>
        <Col xs="auto">
          <CardRadio
            imageSrc="/src/assets/images/2b.png"
            altText="episodio 2"
            text="The Wanderer"
          />
        </Col>
        <Col xs="auto">
          <CardRadio
            imageSrc="/src/assets/images/2c.png"
            altText="episodio 3"
            text={"Michael Bublé & Carly Pearce"}
          />
        </Col>
        <Col xs="auto">
          <CardRadio
            imageSrc="/src/assets/images/2d.png"
            altText="episodio 4"
            text={"Stephan Moccio:The Zane Lowe Interview"}
          />
        </Col>
        <Col xs="auto">
          <CardRadio
            imageSrc="/src/assets/images/2e.png"
            altText="episodio 5"
            text={"Chart Spotlight: Julia Michaels"}
          />
        </Col>
      </Row>
    </Container>
  );
};

export default NuoviRadio;
