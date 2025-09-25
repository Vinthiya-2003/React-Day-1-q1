import React from "react";
import PersonalBio from "./components/PersonalBio";

function App() {
  return (
    <div>
      <PersonalBio
        name="Vindhiya Thavamani"
        age={22}
        bio="I am a budding frontend developer who loves creating simple and clean UI components using React."
      />
    </div>
  );
}

export default App;
