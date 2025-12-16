import React, { use } from 'react';
import PricingCard from '../PricingCard/PricingCard';

const PricingOption = ({fetchPricing}) => {
    let price = use(fetchPricing);

    return (
        <div className='container mx-auto mt-7 md:mt-15'>
            <h2 className='text-3xl font-bold text-center'>Get Our Membership</h2>

            <div className='grid grid-cols-1 md:grid-cols-3 gap-4'>
                {
                    price.map(pricing => <PricingCard key={pricing.id} pricing={pricing}></PricingCard>)
                }
            </div>
        </div>
    );
};

export default PricingOption;