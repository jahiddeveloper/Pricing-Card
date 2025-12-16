import { CircleCheckBig } from "lucide-react";
import React from "react";

const PricingLimitetion = ({limit}) => {
  return (
    <div className="">
      <ul className="leading-9">
        <li className="flex items-center"><CircleCheckBig className={`mr-2 ${limit === "No team collaboration" ? "text-yellow-500" : "text-green-600"} ${limit === "Limited customization options" ? "text-yellow-500" : "text-green-600"}`}></CircleCheckBig>{limit}</li>
      </ul>
    </div>
  );
};

export default PricingLimitetion;
