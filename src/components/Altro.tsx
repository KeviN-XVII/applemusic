import { Container, Row, Col, Button } from "react-bootstrap";

const items = [
  "Esplora per genere",
  "Worldwide",
  "Video musicali",
  "Decenni",
  "Classifiche",
  "Nuovi artisti",
  "Attività e stati d’animo",
  "Audio spaziale",
  "Hit del passato",
];

const Altro = () => {
  return (
    <Container className="mt-4">
      <h5 className="text-white mb-3">Altro da esplorare</h5>

      <Row className="g-3">
        {items.map((item, i) => (
          <Col key={i} xs={12} md={4}>
            <Button
              className="w-100 d-flex justify-content-between align-items-center p-4"
              variant="dark"
              style={{
                backgroundColor: "#2A2A2A",
                border: "none",
                color: "#FA586A",
              }}
            >
              {item}
              <i className="bi bi-chevron-right"></i>
            </Button>
          </Col>
        ))}
      </Row>
    </Container>
  );
};

export default Altro;
