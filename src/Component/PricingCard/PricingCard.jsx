import React, { useState } from "react";
import PricingFeature from "../PricingFeature/PricingFeature";
import PricingLimitetion from "../PricingLimitation/PricingLimitetion";

const PricingCard = ({ pricing }) => {
  let { features, limitations } = pricing;

  let [expand, setExpand] = useState(false);

  return (
    <div className="mt-5 md:mt-10 mx-2 md:mx-0">
      <div className="border-2 border-gray-500 rounded-2xl p-6 h-170 flex flex-col">
        <h1 className="text-3xl font-bold">{pricing.planName}</h1>
        <p className="mt-2 font-semibold">{pricing.tagline}</p>

        <div className="flex mt-4">
          <div className="flex items-end">
            <h4 className="text-4xl font-bold">{pricing.price}</h4>
            <h4 className="text-2xl font-bold ml-1">{pricing.currency}</h4>
          </div>
          <div className="flex items-end ml-3 text-xl">
            <p>/</p>
            <p className="ml-1">{pricing.billingCycle}</p>
          </div>
        </div>
        <p className={`mt-2 font-semibold ${expand ? "" : "truncate"}`}>
          {pricing.description}
          <button onClick={() => setExpand(!expand)}>
            {expand ? "Show less" : "Read more"}
          </button>
        </p>

        <div className="mt-4">
          {features.map((feature, index) => (
            <PricingFeature key={index} feature={feature}></PricingFeature>
          ))}
        </div>

        <h3 className="text-lg font-bold mt-4">Limitations</h3>
        <div className="mt-2 flex-1">
          {limitations.map((limit, index) => (
            <PricingLimitetion key={index} limit={limit}></PricingLimitetion>
          ))}
        </div>
            <button className="btn bg-gray-600 hover:bg-gray-700 hover:transition duration-300 py-6 rounded-lg">{pricing.ctaText}</button>
      </div>
    </div>
  );
};

export default PricingCard;
