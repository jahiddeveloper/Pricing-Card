import { Suspense } from 'react'
import './App.css'
import Navbar from './Component/Navbar/Navbar'
import PricingOption from './Component/PricingOption/PricingOption'
import ResultChart from './Component/ResultChart/ResultChart'

let fetchPricing = fetch("/pricing.json")
.then(res => res.json())

function App() {


  return (
    <>
      <Navbar></Navbar>

      <Suspense fallback = {<h3>Just a sec</h3>}>
      <PricingOption fetchPricing={fetchPricing}></PricingOption>
      </Suspense>

      <ResultChart></ResultChart>
    </>
  )
}

export default App
