import React from 'react';

const Card = ({ children, className = '', hoverEffect = true }) => {
    return (
        <div className={`bg-white rounded-xl shadow-premium border border-gray-100 overflow-hidden ${hoverEffect ? 'hover-lift' : ''} ${className}`}>
            {children}
        </div>
    );
};

export default Card;
