import Footer1 from "@/components/footers/Footer1";
import Header1 from "@/components/headers/Header1";
import Topbar1 from "@/components/headers/Topbar1";
import React from "react";
import "photoswipe/dist/photoswipe.css";
export default function ProductsLayoutPage({ children }) {
  return (
    <>
      <Topbar1 />
      <Header1 />
      {children}
      <Footer1 />
    </>
  );
}
