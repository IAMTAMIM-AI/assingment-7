import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

import { Suspense } from "react";
import "./App.css";
import Countbox from './Components/Countbox';
import Footer from "./Components/Footer";
import Navebar from "./Components/Navebar";
import TaskStatus from "./Components/TaskStatus";
import { ToastContainer } from "react-toastify";

function App() {
  const fatcIssues = fetch("./customer.json").then((res) => res.json());

  return (
    <>
      <Navebar></Navebar>
      <Suspense fallback={<h3>Data Loading Please Wait.....</h3>}>
        <Countbox fatcIssues={fatcIssues}></Countbox>
      </Suspense>

      <Footer></Footer>
      <ToastContainer></ToastContainer>
    </>
  );
}

export default App;
