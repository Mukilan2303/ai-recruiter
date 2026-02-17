const GlassCard = ({ children, className = '', hover = true }) => {
  return (
    <div
      className={`backdrop-blur-xl bg-white/10 border border-white/20 rounded-2xl shadow-lg ${
        hover ? 'hover:bg-white/15 hover:border-white/30 hover:shadow-xl transition-all duration-300' : ''
      } ${className}`}
    >
      {children}
    </div>
  );
};

export default GlassCard;