const Tag = ({ children, variant = "default" }) => {
    const styles = {
        default: "bg-gray-100 text-gray-600",
        accent: "bg-emerald-50 text-emerald-700",
        blog: "bg-blue-50 text-blue-600",
    };
    return (
        <span
            className={`inline-block px-2.5 py-1 text-xs font-medium rounded-full ${styles[variant]}`}
        >
      {children}
    </span>
    );
};
export default Tag;