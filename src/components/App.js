import React, { useState } from "react";
import LoginForm from "./LoginForm";
import "./../styles/App.css";

const App = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const handleLogin = () => {
    setIsLoggedIn(true);
  };

  return (
    <div>
      {/* Do not remove the main div */}
      <main className="app-container">
        <h1>Parent Component</h1>
        <LoginForm isLoggedIn={isLoggedIn} onLogin={handleLogin} />
      </main>
    </div>
  );
};

export default App;
