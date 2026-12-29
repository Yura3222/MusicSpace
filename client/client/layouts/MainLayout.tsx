
import Navbar from "@/components/Navbar";
import Player from "@/components/Player";
import { Container } from "@mui/material";
import React from "react";
import "../app/styles/MainLayout.css";

interface MainLayoutProps {
  children: React.ReactNode;
}

const MainLayout: React.FC<MainLayoutProps> = ({ children }) => {
  return (
    <div className="main-layout">
      <Navbar />

      <Container className="main-content">
        {children}
      </Container>

      <Player />
    </div>
  );
};

export default MainLayout;
