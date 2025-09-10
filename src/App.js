import "./App.css";
import { Navbar, Container, Nav } from "react-bootstrap";
import Akmall from "./img/main-bg.png";
import { useState } from "react";
import data from "./Goods.js";
import { Routes, Route, useNavigate, Outlet } from "react-router-dom";
import Detail from "./routes/Detail.js";

function App() {
  let [shoes] = useState(data);
  let navigate = useNavigate();

  return (
    <div className="App">
      <Navbar bg="dark" variant="dark">
        <Container>
          <Navbar.Brand href="#home">Shoppy</Navbar.Brand>
          <Nav className="me-auto">
            <Nav.Link onClick={() => navigate("/")}>Home</Nav.Link>
            <Nav.Link href="#features">Goods</Nav.Link>
            <Nav.Link onClick={() => navigate("/detail")}>Cart</Nav.Link>
          </Nav>
        </Container>
      </Navbar>

      <Routes>
        <Route
          path="/"
          element={
            <>
              <div>메인페이지</div>
              <div
                className="main-bg"
                style={{ backgroundImage: "url(" + Akmall + ")" }}
              ></div>
              <div className="container">
                <div className="row">
                  {shoes.map((a, i) => (
                    <Product
                      title={a.title}
                      price={a.price}
                      id={a.id}
                      key={i}
                      onClick={() => console.log(a)} // a 찍기
                    />
                  ))}
                </div>
              </div>
            </>
          }
        />
        <Route path="/" element={<div>메인페이지</div>} />
        <Route path="*" element={<div>없는페이지요</div>} />
        <Route path="/detail/:id" element={<Detail shoes={shoes} />} />
        <Route path="/about" element={<About />} />
      </Routes>
    </div>
  );
}

function Product(props) {
  return (
    
    <div className="col-md-4" onClick={props.onClick}>
      <img
        src={"https://codingapple1.github.io/shop/shoes" + props.id + ".jpg"}
        width="80%"
      />
      <h4>{props.title}</h4>
      <p>{props.price}</p>
    </div>
  );
}

function About() {
  return (
    <div>
      <h4>회사정보임</h4>
      <Outlet></Outlet>
    </div>
  );
}

export default App;
