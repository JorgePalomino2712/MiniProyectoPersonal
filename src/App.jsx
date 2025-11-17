import React from 'react'
import Header from './Components/Header'
import './index.css'
import { StaysProvider } from "./Context/StaysContext";
import StaysList from "./Components/StaysList"

export default function App() {


  return (
    <StaysProvider>
      <div className="flex items-center flex-col p-4 min-h-screen dark:bg-slate-950 dark:text-slate-100">
        <Header></Header>
        <StaysList />
      </div>
    </StaysProvider>



  )
}
