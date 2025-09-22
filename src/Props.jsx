import React from "react";
import Card from "./Card";
import img1 from "./assets/lotus1.webp";
import img2 from "./assets/lotus2.webp";
import img3 from "./assets/lotus3.jpg";

const Props = () => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 p-10">
      <Card img={img1} prise="Rs.250" titel="Beautiful Flower" about="This is a lovely flower perfect for gifting." />
      <Card img={img2} prise="Rs.300" titel="Lotus Bloom" about="A fresh lotus flower for home decoration." />
      <Card img={img3} prise="Rs.400" titel="Pink Lotus" about="A rare pink lotus symbol of peace and purity." />
    </div>
  );
};

export default Props;