import { useRestaurants } from "../../store/restaurants-slice/restaurants-slice";
import Cards from "../ShoopsDetails/Details";
import n from './mainProducts.module.css';
import { useEffect, useRef, useState } from "react";

const MainProducts = () => {
    const { isLoading } = useRestaurants();

    const categories = [
        { title: "Новинки", category: "Новое" },
        { title: "Хиты продаж", category: "Хиты" },
        { title: "Комбо наборы", category: "Комбо" }
    ];

    return (
        <div className={n.mainProducts}>
            {categories.map(({ title, category }) => (
                <CategoryBlock
                    key={category}
                    title={title}
                    category={category}
                    isLoading={isLoading}
                />
            ))}
        </div>
    );
};

export default MainProducts;


const CategoryBlock = ({ title, category, isLoading }) => {
    const [showAll, setShowAll] = useState(false);
    const scrollRef = useRef(null);
    const [showLeftArrow, setShowLeftArrow] = useState(false);
    const [showRightArrow, setShowRightArrow] = useState(true);

    const scrollLeft = () => {
        if (scrollRef.current) {
            scrollRef.current.scrollBy({ left: -385, behavior: "smooth" });
        }
    };

    const scrollRight = () => {
        if (scrollRef.current) {
            scrollRef.current.scrollBy({ left: 385, behavior: "smooth" });
        }
    };

    // Функция для проверки видимости стрелок
    const updateArrows = () => {
        if (!scrollRef.current) return;
        
        const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
        setShowLeftArrow(scrollLeft > 0);
        setShowRightArrow(scrollLeft < scrollWidth - clientWidth - 10);
    };

    // Подписка на события скролла
    useEffect(() => {
        const wrapper = scrollRef.current;
        if (wrapper) {
            wrapper.addEventListener('scroll', updateArrows);
            // Инициализация при монтировании
            updateArrows();
        }
        return () => {
            if (wrapper) wrapper.removeEventListener('scroll', updateArrows);
        };
    }, []);

    // Обновление при изменении контента
    useEffect(() => {
        setTimeout(updateArrows, 100);
    }, [isLoading, showAll]);

    return (
        <div className={n.categorySection}>
            <div className={n.header}>
                <h2 className={n.categoryTitle}>{title}</h2>
                <button 
                    className={n.showAllBtn} 
                    onClick={() => setShowAll(prev => !prev)}
                >
                    {showAll ? "Скрыть" : "Все"}
                </button>
            </div>

            {/* Режим скролла */}
            {!showAll ? (
                <div className={n.scrollWrapperContainer}>
                    <div
                        ref={scrollRef}
                        className={n.scrollWrapper}
                    >
                        {isLoading ? (
                            // Скелетоны для скролла
                            Array.from({ length: 5 }).map((_, index) => (
                                <div key={index} className={n.scrollSkeletonCard}>
                                    <div className={n.skeletonImage}></div>
                                    <div className={n.skeletonText}></div>
                                    <div className={n.skeletonText}></div>
                                </div>
                            ))
                        ) : (
                            // Оберните Cards в div с фиксированной шириной
                            <div className={n.scrollContent}>
                                <Cards restaurantId={null} filterCategory={category} />
                            </div>
                        )}
                    </div>

                    {/* Условный рендеринг стрелок */}
                    {!isLoading && showLeftArrow && (
                        <button className={n.arrowLeft} onClick={scrollLeft}>‹</button>
                    )}
                    {!isLoading && showRightArrow && (
                        <button className={n.arrowRight} onClick={scrollRight}>›</button>
                    )}
                </div>
            ) : (
                /* Режим грида */
                <div className={n.productsGrid}>
                    {isLoading ? (
                        Array.from({ length: 8 }).map((_, index) => (
                            <div key={index} className={n.skeletonCard}></div>
                        ))
                    ) : (
                        <Cards restaurantId={null} filterCategory={category} />
                    )}
                </div>
            )}
        </div>
    );
};