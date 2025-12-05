import { Container, Row, Col } from "react-bootstrap";

const Footer = () => {
  return (
    <Container
      fluid
      className="text-white-50 p-4 mt-5"
      style={{ backgroundColor: "#323232", fontSize: "12px" }}
    >
      <Row>
        <Col>
          <p>Italia | English (UK)</p>
          <p>Copyright © 2024 Apple Inc. Tutti i diritti riservati.</p>
          <p>
            Condizioni dei servizi internet | Apple Music e privacy | Avviso sui
            cookie | Supporto | Feedback
          </p>
        </Col>
      </Row>
    </Container>
  );
};
export default Footer;
