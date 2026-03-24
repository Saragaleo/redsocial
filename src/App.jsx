import Navbar from "./components/Navbar";
import ColumnLeft from "./components/ColumnLeft";
import ColumnCentral from "./components/ColumnCentral";
import Publi from "./components/Publi";
import ColumnRight from "./components/ColumnRight";
import Footer from "./components/Footer";


function App() {

  return (
    <>
      <Navbar />
      <div className="w3-container w3-content" style={{ maxWidth: "1400px", marginTop: "80px" }}>
        <div className="w3-row">
          <div className="w3-col m3">
            <ColumnLeft />
          </div>
          <div className="w3-col m7">
            <ColumnCentral />
            <Publi />
            <Publi />
            <Publi />
          </div>
          <div className="w3-col m2">
            <ColumnRight />
          </div>
        </div>
      </div>
      <Footer />
    </>
  )
}

export default App;