const Card = ({ children, className = '' }) => {
  return (
    <div className={`bg-slate-800 rounded-lg shadow-lg ${className}`}>
      {children}
    </div>
  )
}

export default Card
