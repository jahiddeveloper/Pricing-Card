import { CircleCheckBig } from "lucide-react";
import React from "react";

const PricingFeature = ({ feature }) => {
  return (
    <div className="">
      <ul className="leading-9">
        <li className="flex items-center"> <CircleCheckBig className="mr-2 text-green-600"></CircleCheckBig> {feature}</li>
      </ul>
    </div>
  );
};

export default PricingFeature;
