import React from 'react';

const Select = ({ label, name, required = false, value, onChange, options = [], ...props }) => {
    return (
        <div className="form-group">
            {label && <label htmlFor={name}>{label}</label>}
            <select
                id={name}
                name={name}
                required={required}
                value={value}
                onChange={onChange}
                {...props}
            >
                {options.map((option, index) => (
                    typeof option === 'string' ? (
                        <option key={index} value={option}>{option}</option>
                    ) : (
                        <option key={index} value={option.value}>{option.label}</option>
                    )
                ))}
            </select>
        </div>
    );
};

export default Select;
