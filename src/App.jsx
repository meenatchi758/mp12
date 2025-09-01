import React from "react";
import ProfileCard from "./components/ProfileCard";

function App() {
  return (
    <div>
      {/* Passing props */}
      <ProfileCard name="Meena Sriram" age={24} city="Chennai" />

      {/* Without props → default props will be used */}
      <ProfileCard />
    </div>
  );
}

export default App;
