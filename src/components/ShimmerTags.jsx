import { useState, useEffect } from 'react';

const ShimmerTags = ({ items, className, wrapperClassName, subtle }) => {
    const [activeIndex, setActiveIndex] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setActiveIndex(prev => (prev + 1) % items.length);
        }, 2000);
        return () => clearInterval(interval);
    }, [items.length]);

    return (
        <div className={wrapperClassName || 'flex flex-wrap gap-2'}>
            {items.map((item, i) => {
                const distance = Math.abs(i - activeIndex);
                // Fade toward the light background rather than darkening with a filter
                const opacity = subtle
                    ? (distance === 0 ? 1
                        : distance === 1 ? 0.9
                            : distance === 2 ? 0.8
                                : 0.75)
                    : (distance === 0 ? 1
                        : distance === 1 ? 0.85
                            : distance === 2 ? 0.7
                                : distance === 3 ? 0.55
                                    : 0.45);

                return (
                    <span
                        key={item}
                        style={{ opacity }}
                        className={className || 'shimmer-tag text-link text-xs font-mono px-3 py-1 rounded-full border border-line'}
                    >
                        {item}
                    </span>
                );
            })}
        </div>
    );
};

export default ShimmerTags;