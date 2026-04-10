import styles from "./Footer.module.css";
import facebook from '../../assets/follow/fasebook.svg';
import twitter from '../../assets/follow/twitter.svg';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        {/* Верхняя секция */}
        <div className={styles.topSection}>
          <div className={styles.brand}>
            <h1 className={styles.logo}>Phoenix Kitchen</h1>
            <p className={styles.tagline}>Доставляем вкус прямо к вашей двери</p>
          </div>
          
          <div className={styles.socialSection}>
            <p className={styles.socialTitle}>Подпишись на нас:</p>
            <div className={styles.socialLinks}>
              <a
                target="_blank" 
                rel="noopener noreferrer"
                className={styles.socialLink}
                aria-label="Instagram"
              >
                <img src={'https://cdn-icons-png.flaticon.com/512/87/87390.png'} alt="Instagram" />
              </a>
              <a 
                href="#" 
                className={styles.socialLink}
                aria-label="Facebook"
              >
                <img src={facebook} alt="Facebook" />
              </a>
              <a 
                href="#" 
                className={styles.socialLink}
                aria-label="Twitter"
              >
                <img src={twitter} alt="Twitter" />
              </a>
            </div>
          </div>
        </div>

        <div className={styles.divider}></div>

        {/* Секция ссылок */}
        <div className={styles.linksSection}>
          <div className={styles.linksColumn}>
            <h3 className={styles.columnTitle}>Компания</h3>
            <ul className={styles.linksList}>
              <li><a href="#" className={styles.link}>О нас</a></li>
              <li><a href="#" className={styles.link}>Команда</a></li>
              <li><a href="#" className={styles.link}>Карьера</a></li>
              <li><a href="#" className={styles.link}>Ссылки</a></li>
            </ul>
          </div>

          <div className={styles.linksColumn}>
            <h3 className={styles.columnTitle}>Контакты</h3>
            <ul className={styles.linksList}>
              <li><a href="#" className={styles.link}>Помощь и поддержка</a></li>
              <li><a href="#" className={styles.link}>Сотрудничество с нами</a></li>
              <li><a href="#" className={styles.link}>Поезжайте с нами</a></li>
              <li><a href="#" className={styles.link}>Посмотреть все города</a></li>
            </ul>
          </div>

          <div className={styles.linksColumn}>
            <h3 className={styles.columnTitle}>Правовые вопросы</h3>
            <ul className={styles.linksList}>
              <li><a href="#" className={styles.link}>Доступность</a></li>
              <li><a href="#" className={styles.link}>Условия использования</a></li>
              <li><a href="#" className={styles.link}>Политика конфиденциальности</a></li>
              <li><a href="#" className={styles.link}>Политика использования файлов cookie</a></li>
            </ul>
          </div>

          {/* Мобильная секция - приложения */}
          <div className={styles.mobileApps}>
            <h3 className={styles.columnTitle}>Наше приложение</h3>
            <p className={styles.appsText}>Скачайте наше приложение для лучшего опыта</p>
            <div className={styles.appStores}>
              <button className={styles.appButton}>
                <span className={styles.appIcon}></span>
                App Store
              </button>
              <button className={styles.appButton}>
                <span className={styles.appIcon}></span>
                Google Play
              </button>
            </div>
          </div>
        </div>

        {/* Рассылка новостей (опционально) */}
        <div className={styles.newsletter}>
          <h3 className={styles.newsletterTitle}>Будьте в курсе новостей</h3>
          <form className={styles.newsletterForm}>
            <input 
              type="email" 
              placeholder="Ваш email" 
              className={styles.newsletterInput}
              required
            />
            <button type="submit" className={styles.newsletterButton}>
              Подписаться
            </button>
          </form>
          <p className={styles.newsletterNote}>Подписываясь, вы соглашаетесь с нашей Политикой конфиденциальности</p>
        </div>
      </div>

      {/* Нижняя секция */}
      <div className={styles.bottomSection}>
        <div className={styles.bottomContainer}>
          <p className={styles.copyright}>
            © {currentYear} Phoenix Kitchen. Все права защищены.
          </p>
          <div className={styles.bottomLinks}>
            <a href="#" className={styles.bottomLink}>Карта сайта</a>
            <span className={styles.separator}>|</span>
            <a href="#" className={styles.bottomLink}>Правовая информация</a>
            <span className={styles.separator}>|</span>
            <a href="#" className={styles.bottomLink}>Настройки cookies</a>
          </div>
          <p className={styles.credits}>Дизайн: @suleimanov</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;