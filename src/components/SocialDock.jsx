import { Github, Linkedin, FileText, Mail, ArrowRight } from "lucide-react";

const SocialDock = () => {
    const links = [
        { icon: Github, href: "https://github.com/AditiT30", label: "GitHub" },
        { icon: Linkedin, href: "https://www.linkedin.com/in/aditi-t-6377b228b/", label: "LinkedIn" },
        { icon: FileText, href: "/Aditi-Resume (3).pdf", label: "Resume" },
        { icon: Mail, href: "mailto:hello@example.com", label: "Email" },
    ];

    return (
        <div className="flex items-center gap-3 flex-wrap">
            {links.map(({ icon: Icon, href, label }) => (
                <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="
                group relative w-16 h-16 flex items-center justify-center
                bg-gray-900 rounded-2xl
                border border-gray-700/50
                shadow-[0_4px_12px_rgba(0,0,0,0.4),inset_0_1px_0_rgba(255,255,255,0.05)]
                hover:border-gray-500/60 hover:shadow-[0_4px_20px_rgba(100,100,100,0.15),inset_0_1px_0_rgba(255,255,255,0.1)]
                hover:scale-105 hover:-translate-y-1
                transition-all duration-300 ease-out"
                >
                <Icon
                size={24}
                className="text-gray-300 group-hover:text-white transition-colors duration-300"
                strokeWidth={1.5}
                />
                </a>
                ))}

{/* Explore More button */}
<a href="#projects"
className="group relative h-16 px-8 flex items-center gap-2 bg-gray-900 rounded-2xl border border-gray-700/50 shadow-[0_4px_12px_rgba(0,0,0,0.4),inset_0_1px_0_rgba(255,255,255,0.05)] hover:border-gray-500/60 hover:shadow-[0_4px_20px_rgba(100,100,100,0.15),inset_0_1px_0_rgba(255,255,255,0.1)] hover:scale-105 hover:-translate-y-1 transition-all duration-300 ease-out" >
<span className="text-sm font-medium tracking-widest uppercase text-gray-300 group-hover:text-white transition-colors duration-300">
    Explore More
</span>
<ArrowRight
    size={16}
    className="text-gray-400 group-hover:text-white group-hover:translate-x-1 transition-all duration-300"
/>
</a>
</div>
);
};

export default SocialDock;