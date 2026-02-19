import React from 'react';

const Input = ({ label, name, type = 'text', required = false, value, onChange, ...props }) => {
    return (
        <div className="form-group">
            {label && <label htmlFor={name}>{label}</label>}
            <input
                id={name}
                name={name}
                type={type}
                required={required}
                value={value}
                onChange={onChange}
                autoComplete="on"
                {...props}
            />
        </div>
    );
};

export default Input;
