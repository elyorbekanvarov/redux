import React from "react";
import { Outlet } from "react-router-dom";
import Navbar from "./../components/Navbar";
function PublicLayout() {
  return (
    <>
      <header>
        <Navbar></Navbar>
      </header>
      <main>
        <Outlet></Outlet>
      </main>
      <footer></footer>
    </>
  );
}

export default PublicLayout;
