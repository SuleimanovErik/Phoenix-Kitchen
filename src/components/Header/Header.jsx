import { useEffect, useMemo, useState, useRef, useCallback } from 'react';
import Icon from '../../assets/images/logo.jpg';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Badge } from 'antd';
import burgerMenu from '../../assets/images/burger.svg';
import close from '../../assets/images/close.svg';
import useAuthStore from '../../store/auth-slice/auth-slice';
import { useCart } from '../../store/cart-slice/cart-slice';
import hr from './Header.module.css';
import AdressButton from '../AdressButton/AdressButton';
import ProfileAside from '../ProfileAside/ProfileAside';
import { useRestaurants } from '../../store/restaurants-slice/restaurants-slice';
import lupa from './l.svg';

const Header = () => {
  const { user, isLoading: isAuthLoading } = useAuthStore();
  const { cart } = useCart();
  const [isAtTop, setIsAtTop] = useState(true);
  const [isLoaded, setIsLoaded] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [restaurantIcon, setRestaurantIcon] = useState(Icon);
  const [isLogoChanging, setIsLogoChanging] = useState(false);
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const searchRef = useRef(null);
  const navigate = useNavigate();
  const location = useLocation();
  const pathnameRef = useRef(location.pathname);
  
  const isAuthenticated = !!user;
  const isLoading = useMemo(() => isAuthLoading, [isAuthLoading]);
  const totalItems = useMemo(() => 
    cart.reduce((sum, item) => sum + item.quantity, 0), 
    [cart]
  );

  const { data: restaurants, isLoading: isRestaurantsLoading } = useRestaurants();

  // Эффект загрузки и скролла
  useEffect(() => {
    const timer = setTimeout(() => setIsLoaded(true), 100);
    
    let ticking = false;
    
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const scrollTop = window.scrollY;
          setIsAtTop(scrollTop < 20);
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // Инициализация

    return () => {
      clearTimeout(timer);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  // Эффект изменения логотипа
  useEffect(() => {
    if (!restaurants || location.pathname === pathnameRef.current) return;

    pathnameRef.current = location.pathname;
    const restaurantId = location.pathname.split("/restaurants/")[1];

    const changeLogo = async () => {
      setIsLogoChanging(true);
      await new Promise(resolve => setTimeout(resolve, 150));

      if (restaurantId) {
        const currentRestaurant = restaurants.find(r => r.id === restaurantId);
        setRestaurantIcon(currentRestaurant?.icon || Icon);
      } else {
        setRestaurantIcon(Icon);
      }

      setIsLogoChanging(false);
    };

    changeLogo();
  }, [restaurants, location.pathname]);

  // Обработчики поиска
  const handleSearchChange = useCallback((e) => {
    setSearchQuery(e.target.value);
  }, []);

  const clearSearch = useCallback(() => {
    setSearchQuery('');
    if (searchRef.current) {
      searchRef.current.focus();
    }
  }, []);

  const handleSearchSubmit = useCallback((e) => {
    e.preventDefault();
    const trimmedQuery = searchQuery.trim();
    if (trimmedQuery) {
      navigate(`/search?query=${encodeURIComponent(trimmedQuery)}`);
    }
  }, [searchQuery, navigate]);

  // Закрытие меню при клике вне его
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (isMenuOpen && !e.target.closest(`.${hr.fullscreenMenu}`) && !e.target.closest(`.${hr.burger}`)) {
        setIsMenuOpen(false);
      }
    };

    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, [isMenuOpen]);

  const combinedIsLoading = useMemo(
    () => isLoading || isRestaurantsLoading,
    [isLoading, isRestaurantsLoading]
  );

  // Функции для меню
  const toggleMenu = useCallback(() => {
    setIsMenuOpen(prev => !prev);
  }, []);

  const closeMenu = useCallback(() => {
    setIsMenuOpen(false);
  }, []);

  const handleMenuLinkClick = useCallback(() => {
    closeMenu();
  }, [closeMenu]);

  // Стиль для логотипа
  const logoStyle = useMemo(() => ({
    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
    width: restaurantIcon === Icon ? '46px' : '54px',
    opacity: isLogoChanging ? 0 : 1,
    transform: isLogoChanging ? 'scale(0.9)' : 'scale(1)',
  }), [restaurantIcon, isLogoChanging]);

  return (
    <>
      <header className={`${hr.header} ${isAtTop ? hr.atTop : ''} ${isLoaded ? hr.loaded : ''}`}>
        <div className={hr.header_content}>
          
          {/* Левая часть */}
          <div className={hr.leftBlock}>
            <button 
              className={`${hr.burger} ${isMenuOpen ? hr.burgerActive : ''}`} 
              onClick={toggleMenu}
              aria-label="Меню"
            >
              <img src={burgerMenu} alt="Меню" />
            </button>
            
            <div className={hr.logoContainer}>
              {combinedIsLoading ? (
                <div className={hr.skeletonLogo}></div>
              ) : (
                <Link to="/" className={hr.logoTitle} aria-label="На главную">
                  <img 
                    src={"https://cdn-icons-png.flaticon.com/512/6165/6165375.png"} 
                    alt="Phoenix Kitchen" 
                    style={logoStyle}
                    className={hr.logoImage}
                  />
                </Link>
              )}
            </div>

            {/* Поисковая строка */}
            <form onSubmit={handleSearchSubmit} className={hr.searchForm}>
              {combinedIsLoading ? (
                <div className={hr.skeletonSearch}></div>
              ) : (
                <div className={`${hr.searchContainer} ${isSearchFocused ? hr.searchFocused : ''}`}>
                  <div className={hr.searchInputWrapper}>
                    <input
                      ref={searchRef}
                      type="text"
                      placeholder="Название, кухня или блюдо"
                      className={hr.searchInput}
                      value={searchQuery}
                      onChange={handleSearchChange}
                      onFocus={() => setIsSearchFocused(true)}
                      onBlur={() => setIsSearchFocused(false)}
                      aria-label="Поиск блюд"
                    />
                    {searchQuery && (
                      <button
                        type="button"
                        className={hr.clearButton}
                        onClick={clearSearch}
                        aria-label="Очистить поиск"
                      >
                        <div className={hr.clearIcon}>×</div>
                      </button>
                    )}
                    <div className={hr.searchIcon}>
                      <img style={{width:"22px"}} src={lupa} alt="" />
                    </div>
                  </div>
                  <button type="submit" className={hr.searchButton} aria-label="Найти">
                    Найти
                  </button>
                </div>
              )}
            </form>

            {/* Кнопка адреса */}
            {combinedIsLoading ? (
              <div className={hr.skeletonAdress}></div>
            ) : (
              <div className={hr.adressWrapper}>
                <AdressButton />
              </div>
            )}
          </div>

          {/* Правая часть */}
          <div className={hr.rightBlock}>
            {combinedIsLoading ? (
              <>
                <div className={hr.skeletonIcon}></div>
                <div className={hr.skeletonProfile}></div>
              </>
            ) : isAuthenticated ? (
              <>
                <Link to="/cart" className={hr.cartLink} aria-label="Корзина">
                  <Badge 
                    count={totalItems} 
                    overflowCount={99} 
                   
                    showZero={false}
                  >
                    <div className={hr.cartIconWrapper}>
                      <img
                        src={'https://cdn-icons-png.flaticon.com/512/7086/7086260.png'}
                        className={hr.cartIcon}
                        alt="Корзина"
                      />
                    </div>
                  </Badge>
                </Link>
                <div className={hr.profileWrapper}>
                  <ProfileAside />
                </div>
              </>
            ) : (
              <div className={hr.profileWrapper}>
                <ProfileAside />
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Полноэкранное меню */}
      <div className={`${hr.fullscreenMenu} ${isMenuOpen ? hr.menuOpen : ''}`}>
        <div className={hr.menuHeader}>
          <button 
            className={hr.closeButton} 
            onClick={closeMenu}
            aria-label="Закрыть меню"
          >
            <img src={close} alt="Закрыть" className={hr.closeImg} />
          </button>
        </div>
        
        <div className={hr.menuContent}>
          <div className={hr.menuSection}>
            <h3 className={hr.menuTitle}>Аккаунт</h3>
            <div className={hr.menuItem}>
              <span className={hr.menuItemText}>Профиль</span>
              <div className={hr.menuItemIcon}>
                <ProfileAside />
              </div>
            </div>
          </div>

          <div className={hr.menuSection}>
            <h3 className={hr.menuTitle}>Корзина</h3>
            <Link 
              to="/cart" 
              className={hr.menuItem} 
              onClick={handleMenuLinkClick}
            >
              <span className={hr.menuItemText}>
                Корзина {totalItems > 0 && `(${totalItems})`}
              </span>
              <div className={hr.menuItemIcon}>
                <img
                  src={'https://thumbs.dreamstime.com/z/shopping-cart-icon-vector-sale-170608151.jpg?w=768'}
                  className={hr.menuCartIcon}
                  alt="Корзина"
                />
              </div>
            </Link>
          </div>

          <div className={hr.menuSection}>
            <h3 className={hr.menuTitle}>Навигация</h3>
            <Link to="/" className={hr.menuLink} onClick={handleMenuLinkClick}>
              Главная
            </Link>
            <Link to="/restaurants" className={hr.menuLink} onClick={handleMenuLinkClick}>
              Рестораны
            </Link>
            <Link to="/favorites" className={hr.menuLink} onClick={handleMenuLinkClick}>
              Избранное
            </Link>
            <Link to="/orders" className={hr.menuLink} onClick={handleMenuLinkClick}>
              Мои заказы
            </Link>
          </div>

          <div className={hr.menuFooter}>
            <AdressButton />
            <div className={hr.menuContacts}>
              <p className={hr.contactText}>Техподдержка: 8-800-XXX-XXXX</p>
              <p className={hr.contactText}>support@phoenixkitchen.com</p>
            </div>
          </div>
        </div>
      </div>

      {/* Затемнение фона */}
      {isMenuOpen && <div className={hr.overlay} onClick={closeMenu} />}
      
      <div className={hr.headerSpacer}></div>
    </>
  );
};

export default Header;