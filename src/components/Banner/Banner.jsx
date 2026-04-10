import { useState, useEffect } from 'react';
import './Banner.css';

const Banner = () => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const backgrounds = [
    {
      id: 1,
      image: 'https://images01.nicepage.com/a1389d7bc73adea1e1c1fb7e/f55c87d06a345e9c94021f3e/3007283.jpg',
      title: 'Комбо наборы',
      description: 'Попробуйте наши новинки'
    },
    {
      id: 2,
      image: 'https://file.v03ai.com/nano-banana/2c2caa1d3148d8bc9db1d7f436815e95-11ab8f37-1183-4bcd-86cb-e1bccf9a9458.png',
      title: 'Специальное предложение',
      description: 'Экономьте с нашими комбо'
    },
    {
      id: 3,
      image: 'https://file.v03ai.com/nano-banana/9b9e4e5b1440e0bc582dcdf11dbe045e-f7368286-fbd0-4714-b7b9-14120edd1aec.png',
      title: 'Скидки до 30%',
      description: 'Только в этом месяце'
    },
    {
      id: 4,
      image: 'https://file.v03ai.com/nano-banana/54651ea590a04f749a3f7d3e8c887dfb-93437269-a681-4ba1-a822-31c0e2b98c56.png',
      title: 'Бесплатная доставка',
      description: 'При заказе от 500 сом'
    }
  ]; 

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex(prev =>
        prev === backgrounds.length - 1 ? 0 : prev + 1
      );
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="hero-banner">
      <div className="background-container">
        {backgrounds.map((bg, index) => (
          <div
            key={bg.id}
            className={`background-image ${index === currentImageIndex ? 'active' : ''}`}
            style={{ backgroundImage: `url(${bg.image})` }}
          />
        ))}
      </div>

     

      <div className="hero-indicators">
        {backgrounds.map((_, index) => (
          <button
            key={index}
            className={`indicator ${index === currentImageIndex ? 'active' : ''}`}
            onClick={() => setCurrentImageIndex(index)}
          />
        ))}
      </div>

    </div>
  );
};

export default Banner;
