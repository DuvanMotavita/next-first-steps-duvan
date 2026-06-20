import type { Metadata } from "next";

export const metadata:Metadata = {
 title: 'Pricing Page',
 description: 'This is the page for pricing service',
 keywords: ['Pricing page','Duvan','information']
};


export default function PricingPage(){
    return (
        <>
         <span className="text-7xl" >Pricing Page</span>

        </>
    )
}