import "./App.css";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import AppleNav from "./components/AppleNav";
import Novita from "./components/Novita";
import NuoviRadio from "./components/NuoviRadio";
import Artist from "./components/Artist";
import TopBar from "./components/TopBar";
import Altro from "./components/Altro";
import Footer from "./components/Footer";
import { Container, Row, Col } from "react-bootstrap";
import Barlg from "./components/Barlg";

function App() {
  return (
    <Container fluid className="p-0 min-vh-100 d-flex flex-column">
      <div className="d-lg-none">
        <TopBar />
      </div>

      <Row className="flex-grow-1 g-0">
        <Col lg={2} className="d-none d-lg-flex">
          <AppleNav />
        </Col>
        <Col lg={10} className="p-0 d-flex flex-column">
          <Barlg />
          <Novita />
          <NuoviRadio />
          <div className="d-flex flex-wrap gap-3">
            <Artist artistName="Pupo" />
          </div>
          <Altro />
          <div className="mt-auto">
            <Footer />
          </div>
        </Col>
      </Row>
    </Container>
  );
}

export default App;
