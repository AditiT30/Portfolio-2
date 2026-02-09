const Card = ({ children, className = "", hover = true, padding = true }) => (
    <div
        className={`
      bg-blue-800/60 backdrop-blur-xl border border-gray/40 rounded-3xl shadow-sm hover:bg-black/10
      transition-all duration-300 ease-out
      ${hover ? "hover:shadow-md hover:scale-[1.015] hover:-translate-y-0.5" : ""}
      ${padding ? "p-6" : ""}
      ${className}
    `}
    >
        {children}
    </div>
);
export default Card;