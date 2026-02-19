import React from 'react';

const Button = ({ children, type = 'button', variant = 'primary', loading = false, disabled = false, fullWidth = false, ...props }) => {
    const className = `btn btn-${variant} ${fullWidth ? 'full-width' : ''} ${loading ? 'loading' : ''}`;

    return (
        <button
            type={type}
            className={className}
            disabled={disabled || loading}
            {...props}
        >
            {loading ? 'Processing...' : children}
        </button>
    );
};

export default Button;
