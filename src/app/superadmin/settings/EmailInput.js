'use client';

import React from 'react';

export default function EmailInput({ value, onChange, placeholder = "Email" }) {
  return (
    <input
      type="email"
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      style={{
        width: '906.7px',
        height: '67.46px',
        borderRadius: '13.49px',
        border: '1.35px solid #e5e7eb',
        paddingTop: '16.19px',
        paddingRight: '21.59px',
        paddingBottom: '16.19px',
        paddingLeft: '21.5px',
        fontSize: '14px',
        outline: 'none',
        boxSizing: 'border-box'
      }}
      className="focus:ring-2 focus:ring-blue-500 focus:border-transparent"
    />
  );
}
