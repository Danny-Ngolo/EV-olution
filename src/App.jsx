import React, { useEffect, useState } from 'react'
import Background from './Components/Background/Background';
import Navbar from './Components/Navbar/Navbar';
import Hero from './Components/Hero/Hero';

const App = () => {

  useEffect(() => {
    setInterval(() => {
      setHeroCount(count => count === 2 ? 0 : count + 1)
    }, 3000)
  }, [])

  let heroData = [
    {text1: "Dive into", text2: "What you love"},
    {text1: "Indulge", text2: "your passions"},
    {text1: "Give into", text2: "your passions"},
  ];
  const [playStatus, setPlayStatus] = useState(false);
  const [heroCount, setHeroCount] = useState(0);

  return (
    <div>
      <Background playStatus={playStatus} heroCount={heroCount} />
      <Navbar />
      <Hero
        setPlayStatus={setPlayStatus}
        heroCount={heroCount}
        setHeroCount={setHeroCount}
        playStatus={playStatus}
        heroData={heroData[heroCount]}
      />
    </div>
  )
}

export default App