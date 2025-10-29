import './Hero.css';
import arrowIcon from '../../assets/arrow-img.webp';
import playIcon from '../../assets/play.png';
import pauseIcon from '../../assets/pause.png';

function Hero({setPlayStatus, playStatus, heroData, heroCount, setHeroCount}) {
  return (
    <div className="hero">
      <div className="hero-text">
        <p>{heroData.text1}</p>
        <p>{heroData.text2}</p>
      </div>
      <div className="hero-explore">
        <p>Explore the hero</p>
        <img src={arrowIcon} />
      </div>
      <div className="hero-dot-play">
        <ul className="hero-dots">
          <li onClick={() => setHeroCount(0)} className={heroCount === 0 ? "hero-dot orange" : "hero-dot"}></li>
          <li onClick={() => setHeroCount(1)} className={heroCount === 1 ? "hero-dot orange" : "hero-dot"}></li>
          <li onClick={() => setHeroCount(2)} className={heroCount === 2 ? "hero-dot orange" : "hero-dot"}></li>
        </ul>
        <div className="hero-play">
          <img onClick={() => setPlayStatus(!playStatus)} src={!playStatus ? playIcon : pauseIcon} alt="" />
          <p>See the video</p>
        </div>
      </div>
    </div>
  )
}

export default Hero