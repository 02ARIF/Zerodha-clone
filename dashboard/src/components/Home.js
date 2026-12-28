import { useEffect, useState } from "react";
import axios from "axios";

import Dashboard from "./Dashboard";
import TopBar from "./TopBar";

const Home = () => {
  const [isChecking, setIsChecking] = useState(true);

  useEffect(() => {
    axios
      .get("http://localhost:3002/me", { withCredentials: true })
      .then(() => setIsChecking(false))
      .catch(() => {
        window.location.href = "http://localhost:3000/login";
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