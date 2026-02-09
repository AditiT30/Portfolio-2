const Header = ({DATA}) => (
    <section className="mb-8">
        <div className="flex items-center gap-2 mb-5">
      <span className="relative flex h-2.5 w-2.5">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
        <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" />
      </span>
            <span className="text-sm font-medium text-gray-500 tracking-wide">
        Available for projects
      </span>
        </div>
        <h1
            className="text-4xl sm:text-5xl font-bold text-[#0047AB] leading-tight mb-4"
            style={{ fontFamily: "'Outfit', sans-serif" }}
        >
            Hi, I'm {DATA.name}
            <br />
            <span className="text-gray-400">{DATA.role}</span>
        </h1>
        <p className="text-base sm:text-lg text-gray-500 max-w-xl leading-relaxed">
            {DATA.about}
        </p>
    </section>
);
export default Header;