import {Code2, Github, Linkedin, Mail, Rss, Twitter} from "lucide-react";

const Footer = ({DATA}) => (
    <footer className="border-t border-gray-100 pt-10 pb-8 mt-8">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 text-sm">
            <div>
                <p className="font-semibold text-gray-900 mb-3" style={{ fontFamily: "'Outfit', sans-serif" }}>
                    {DATA.name}
                </p>
                <p className="text-gray-400 text-xs leading-relaxed">
                    A dedicated problem-solver who
                    <br />
                    thrives on learning and building.
                </p>
            </div>
            <div>
                <p className="text-xs font-medium text-gray-400 uppercase tracking-wider mb-3">
                    Me
                </p>
                <ul className="space-y-2">
                    {["Projects", "Blog", "Bookmarks"].map((item) => (
                        <li key={item}>
                            <a
                                href="#"
                                className="text-gray-500 hover:text-gray-900 transition-colors duration-200 text-sm"
                            >
                                {item}
                            </a>
                        </li>
                    ))}
                </ul>
            </div>
            <div>
                <p className="text-xs font-medium text-gray-400 uppercase tracking-wider mb-3">
                    Elsewhere
                </p>
                <ul className="space-y-2">
                    {[
                        { name: "GitHub", icon: Github },
                        { name: "LinkedIn", icon: Linkedin },
                        { name: "Twitter", icon: Twitter },
                    ].map(({ name, icon: Icon }) => (
                        <li key={name}>
                            <a
                                href="#"
                                className="flex items-center gap-1.5 text-gray-500 hover:text-gray-900 transition-colors duration-200 text-sm"
                            >
                                <Icon size={13} />
                                {name}
                            </a>
                        </li>
                    ))}
                </ul>
            </div>
            <div>
                <p className="text-xs font-medium text-gray-400 uppercase tracking-wider mb-3">
                    This site
                </p>
                <ul className="space-y-2">
                    {[
                        { name: "RSS", icon: Rss },
                        { name: "Source Code", icon: Code2 },
                        { name: "Contact", icon: Mail },
                    ].map(({ name, icon: Icon }) => (
                        <li key={name}>
                            <a
                                href="#"
                                className="flex items-center gap-1.5 text-gray-500 hover:text-gray-900 transition-colors duration-200 text-sm"
                            >
                                <Icon size={13} />
                                {name}
                            </a>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
        <div className="mt-8 pt-6 border-t border-gray-50 flex flex-col sm:flex-row items-center justify-between gap-2">
            <p className="text-xs text-gray-300">
                © 2025 {DATA.name}. All rights reserved.
            </p>
            <p className="text-xs text-gray-300">
                Last updated on Feb 8, 2026
            </p>
        </div>
    </footer>
);
export default Footer;