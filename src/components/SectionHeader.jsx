function SectionHeader({ eyebrow, title, subtitle }) {
    return (
        <div className="mb-10">
            {eyebrow && (
                <p className="text-xs font-semibold uppercase tracking-widest text-gray-400 mb-3">{eyebrow}</p>
            )}
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 tracking-tight">{title}</h2>
            {subtitle && (
                <p className="mt-2 text-gray-500 text-sm md:text-base max-w-xl leading-relaxed">{subtitle}</p>
            )}
        </div>
    );
}
export default SectionHeader;