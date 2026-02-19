import React from 'react';

const TextArea = ({ label, name, required = false, value, onChange, rows = 5, ...props }) => {
    return (
        <div className="form-group">
            {label && <label htmlFor={name}>{label}</label>}
            <textarea
                id={name}
                name={name}
                required={required}
                value={value}
                onChange={onChange}
                rows={rows}
                {...props}
            ></textarea>
        </div>
    );
};

export default TextArea;
