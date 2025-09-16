import React from "react";
import "./App.css";
import Header from "./components/header/Header";
import Main from "./components/main/Main.jsx";
import Footer from './components/footer/Footer.jsx'

const App = () => {
  return (
    <div>
      <Header />
      <Main />
      <Footer />
    </div>
  );
};

export default App;
