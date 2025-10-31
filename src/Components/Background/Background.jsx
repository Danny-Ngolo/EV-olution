import './Background.css';
import redCar from '../../assets/red_car.webp';
import whiteCar from '../../assets/white_car.webp';
import blackCar from '../../assets/black_car.webp';
import video1 from '../../assets/demo_video.mp4';

function Background({ playStatus, heroCount }) {
    if (playStatus) {
        return <video className='background fade-in' autoPlay muted loop>
            <source src={video1} type="video/mp4" />
        </video>
    };

    if (heroCount === 0) {
        return <img className="background fade-in" src={whiteCar} />
    };
    if (heroCount === 1) {
        return <img className="background fade-in" src={blackCar} />
    };
    if (heroCount === 2) {
        return <img className="background fade-in" src={redCar} />
    };
}

export default Background