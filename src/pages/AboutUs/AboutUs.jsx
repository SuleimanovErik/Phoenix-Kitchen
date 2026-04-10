import Hamburger from '../../assets/images/Hamburger.svg';
import { useEffect } from 'react';
import s from './AboutUs.module.css';

const AboutUs = () => {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add(s.visible);
          }
        });
      },
      { threshold: 0.1 }
    );

    const elements = document.querySelectorAll(`.${s.animateOnScroll}`);
    elements.forEach(el => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <section className={s.aboutSection}>
      <div className={s.backgroundImage}></div>
      <div className={s.overlay}></div>
      
      <div className={s.containTitle}>
        <h1 className={`${s.resTitle} ${s.animateOnScroll}`}>
          <span className={s.titleText}>О нас</span>
          <span className={s.titleUnderline}></span>
        </h1>
      </div>
      
      <div className={s.about}>
        <div className={s.item}>
          <div className={`${s.imageContainer} ${s.animateOnScroll}`}>
            <div className={s.imageWrapper}>
              <img 
                src={Hamburger} 
                alt="Вкусный бургер из ресторана Phoenix Kitchen" 
                className={s.image}
                loading="lazy"
              />
              <div className={s.imageOverlay}></div>
              <div className={s.imageBadge}>
                <span className={s.badgeText}>Fresh & Tasty</span>
              </div>
            </div>
          </div>
          
          <div className={`${s.text} ${s.animateOnScroll}`}>
            <div className={s.textContent}>
              <h2 className={s.textTitle}>
                Добро пожаловать в <span className={s.highlight}>PHOENIX KITCHEN</span>
              </h2>
              
              <div className={s.textParagraphs}>
                <p className={s.paragraph}>
                  <strong>PHOENIX KITCHEN</strong> — это современная платформа для заказа 
                  и доставки еды из лучших ресторанов города Кара-Балта.
                </p>
                
                <p className={s.paragraph}>
                  Наш проект разработан на React с использованием Vite, что обеспечивает 
                  высокую скорость работы и отзывчивый интерфейс. Мы создаем удобный сервис 
                  для жителей и гостей Кыргызстана, который позволяет быстро находить 
                  рестораны и заказывать любимые блюда.
                </p>
                
                
                
                <p className={s.paragraph}>
                  Наша цель — сделать процесс заказа еды максимально простым и приятным, 
                  предоставляя качественный сервис и широкий выбор кухонь.
                </p>
              </div>
              
             
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutUs;