import React from "react";

export default function PlaceholderPage({ name }) {
  return (
    <div style={{ padding: "2rem", textAlign: "center", color: "#888" }}>
      <h2>{name}</h2>
      <p>This page is under construction.</p>
    </div>
  );
}
