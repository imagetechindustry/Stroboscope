"use client";

import React from "react";
import Navbar from "./layout/Navbar";
import Footer from "./layout/Footer";
import QuoteModal from "./common/QuoteModal";

export default function PublicShell({ children }) {
  return (
    <div className="min-h-screen bg-white font-sans flex flex-col relative">
      <Navbar />
      <div className="flex-grow flex flex-col">{children}</div>
      <Footer />
      <QuoteModal />
    </div>
  );
}
