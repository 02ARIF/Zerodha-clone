import { useEffect, useState } from "react";
import axios from "axios";
import { API, FRONTEND } from "../config";
import Dashboard from "./Dashboard";
import TopBar from "./TopBar";

const Home = () => {
  const [isChecking, setIsChecking] = useState(true);

  useEffect(() => {
    axios
      .get(`${API}/me`, { withCredentials: true })
      .then(() => setIsChecking(false))
      .catch(() => {
        window.location.href = `${FRONTEND}/login`;
      });
  }, []);

  if (isChecking) return <p>Loading...</p>;

  return (
    <>
      <TopBar />
      <Dashboard />
    </>
  );
};

export default Home;