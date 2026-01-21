import React from 'react'

const OverView = ({title, value}) => {
  return (
    <div style={{
      border: '1px solid #ccc',
      borderRadius: '8px',
      padding: '1rem',
      minWidth: '150px',
      textAlign: 'center'
    }}>
      <h3>{title}</h3>
      <p style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>{value}</p>
    </div>
  )
}

export default OverView
