import React from "react";
import { makeStyles } from "@mui/styles"; // Use @mui/styles for styling
import HomePage from "./Pages/HomePage";
import './App.css';
import "react-alice-carousel/lib/alice-carousel.css";
import Header from "./components/Header";
import { BrowserRouter, Route, Routes } from "react-router-dom"; // Updated import
import CoinPage from "./Pages/CoinPage";
import Alert from "./components/Alert";

const useStyles = makeStyles(() => ({
  App: {
    backgroundColor: "#14161a",
    color: "white",
    minHeight: "100vh",
  },
}));

function App() {
  const classes = useStyles();

  return (
    <BrowserRouter>
      <div className={classes.App}>
        <Header />
        <Routes>
          {/* Updated to use element instead of component */}
          <Route path="/" element={<HomePage />} />
          <Route path="/coins/:id" element={<CoinPage />} />
        </Routes>
      </div>
      <Alert/>
    </BrowserRouter>
  );
}

export default App;
