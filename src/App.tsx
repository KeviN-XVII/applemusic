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

function App() {
  return (
    <>
      {/* <AppleNav /> */}
      <TopBar />
      <Novita />
      <NuoviRadio />
      <Artist artistName="Pupo" />
      <Altro />
      <Footer />
    </>
  );
}

export default App;
