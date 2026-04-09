import React from 'react'
import './allcss.css'

const Tile = ({letter, status, isanimating}) => {
  return (
    <div className={`tile ${status} ${isanimating ? 'animate-spin': ""}`} style={{backgroundColor: status}}>
      {letter}
    </div>
  )
}

export default Tile