
import {
    Keyboard,
    Briefcase,
} from "lucide-react";


import BlogSection from "./components/BlogSection.jsx";
import Footer from "./components/Footer.jsx";
import GithubCard from "./components/GithubCard.jsx";
import Header from "./components/Header.jsx";
import ProjectsSection from "./components/ProjectsSection.jsx";
import SpotifyCard from "./components/SpotifyCard.jsx";
import StatsCard from "./components/StatsCard.jsx";
import TechStackCard from "./components/TechStackCard.jsx";
import LocationCard from "./components/LocationCard.jsx";
import SocialDock from "./components/SocialDock.jsx";


// DATA
const DATA = {
    name: "Aditi",
    role: "Frontend Developer",
    tagline: "Building elegant & user friendly interfaces",
    about:
        "Mainly working in the JavaScript ecosystem. A dedicated problem-solver who thrives on learning and building products that make a difference.",
    location: "New Delhi , India",
    timezone: "IST",
    lastSong: {
        title: "Piano Man",
        artist: "Billy Joel",
        progress: 67,
    },
    typingSpeed : `100-120` ,
    yearsExperience : `1`,
    github: {
        lastCommit: "Added Dashboard",
        lastCommitTime: "12h ago",
        contributions: [3,1,4,2,5,3,2,4,1,3,5,4,2,1,3,4,5,2,3,1,4,2,5,3,1,2,4,3,5,1,2,4,3,1,5,2,4,3,2,1,5,3,4,2,1,3,5,4,2,3],
    },
    projects: [
        {
            id: 1,
            title: "ShopSpace-[e-commerce-Dashboard]",
            description:
                "A high-performance, data-dense administrative interface built to manage platform services, user subscriptions, and real-time retail analytics.",
            tags: ["Tailwind", "React.js","Charts","Dashboard"],
            year: "2026",
            color: "#E8F4FD",
        },
        {
            id: 2,
            title: "MovieBase",
            description:
                "A high-performance movie discovery application built with React 19 and Tailwind CSS, featuring real-time data fetching from TMDB and a custom-built trending system using Appwrite.",
            tags: ["Frontend", "React.js", "TMDB API"],
            year: "2025",
            color: "#FDE8F4",
        },
        {
            id: 3,
            title: "ManasCare",
            description:
                "A comprehensive wellness and healthcare management platform designed to streamline patient-provider interactions and simplify health tracking.",
            tags: ["React", "Chatbot", "Analytics"],
            year: "2025",
            color: "#E8FDE8",
        },
    ],
    blogs: [
        {
            id: 1,
            title: "How LinkedIn Built an AI-Powered Hiring Assistant",
            date: "Dec 16, 2025",
            readTime: "5 min read",
            tags: ["LLMs", "AI Agents"],
            description: "Recruiting is a profession that demands both strategic thinking and meticulous attention to detail.LinkedIn’s Hiring Assistant represents a new approach to solving this challenge.",
            link: "https://blog.bytebytego.com/",
        },
        {
            id: 2,
            title: "Small Tips to Write Better React Code",
            date: "July 30, 2020",
            readTime: "3 min read",
            tags: ["React", "Javascript"],
            description: "Learn how to use some JavaScript features to clean up your code",
            link: "https://levelup.gitconnected.com/",
        },
        {
            id: 3,
            title: "The Modern Front End Developer",
            date: "May 01, 2024",
            readTime: "4 min read",
            tags: ["Frontend" , "Software"],
            description: "How Front-end development has evolved a lot over the years?",
            link: "https://frontendfocus.substack.com/",
        },
        {
            id: 4,
            title: "The Modern Web Weekly",
            date: "2024",
            readTime: "5 min read",
            tags: ["React", "Next.js"],
            description: "Next.js, React Server Components (RSC), and the cutting edge of the web.",
            link: "https://modernwebweekly.substack.com/",
        },
    ],
    techStack: [
        "React", "Next.js", "Node.js", "Tailwind CSS",
        "MySQL", "Prisma", "Git", "AWS", "Chart.js",
    ],
    socials: {
        github: "https://github.com",
        linkedin: "https://linkedin.com",
        twitter: "https://twitter.com",
        email: "ataditi3010@gmail.com",
    },
};

// App
export default function Portfolio() {
    return (
        <>
            <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@400;500;600;700;800&family=DM+Sans:ital,opsz,wght@0,9..40,300..700;1,9..40,300..700&display=swap');

        * { box-sizing: border-box; }

        body, html {
          margin: 0;
          padding: 0;
          font-family: 'DM Sans', system-ui, sans-serif;
          background: #fdfdfd;
          color: #111;
          -webkit-font-smoothing: antialiased;
        }

        .line-clamp-1 {
          display: -webkit-box;
          -webkit-line-clamp: 1;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
        .line-clamp-2 {
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }

        @keyframes fade-in-up {
          from { opacity: 0; transform: translateY(16px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .animate-fade-in {
          animation: fade-in-up 0.6s ease-out both;
        }

        .stagger-1 { animation-delay: 0.05s; }
        .stagger-2 { animation-delay: 0.1s; }
        .stagger-3 { animation-delay: 0.15s; }
        .stagger-4 { animation-delay: 0.2s; }
        .stagger-5 { animation-delay: 0.25s; }
        .stagger-6 { animation-delay: 0.3s; }
      `}</style>

            <div className="min-h-screen" style={{ background: "linear-gradient(135deg, #010101, #0F52BA)" }}>
                <div className="max-w-3xl mx-auto px-5 py-12 sm:py-20">
                    {/* Header */}
                    <div className="animate-fade-in">
                        <Header DATA={DATA} />
                    </div>
                    <div className=" rounded-3xl p-8">
                        <SocialDock />
                    </div>
                    {/* Bento Grid */}
                    <section className="mb-12 animate-fade-in stagger-2">
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                            {/* Row 1 */}
                            <div className="sm:col-span-1 lg:col-span-1">
                                <LocationCard DATA={DATA} />
                            </div>
                            <div className="sm:col-span-1 lg:col-span-1">
                                <SpotifyCard DATA={DATA} />
                            </div>
                            <div className="sm:col-span-1 lg:col-span-1">
                                <StatsCard
                                    icon={Keyboard}
                                    label="Typing Speed"
                                    value={DATA.typingSpeed}
                                    suffix="wpm"
                                />
                            </div>
                            <div className="sm:col-span-1 lg:col-span-1">
                                <StatsCard
                                    icon={Briefcase}
                                    label="Experience"
                                    value={DATA.yearsExperience}
                                    suffix="year"
                                />
                            </div>

                            {/* Row 2 */}
                            <div className="sm:col-span-2 lg:col-span-2">
                                <GithubCard DATA={DATA} />
                            </div>
                            <div className="sm:col-span-2 lg:col-span-2">
                                <TechStackCard DATA={DATA} />
                            </div>
                        </div>
                    </section>

                    {/* Projects */}
                    <div className="animate-fade-in stagger-4">
                        <ProjectsSection DATA={DATA} />
                    </div>

                    {/* Blog */}
                    <div className="animate-fade-in stagger-5">
                        <BlogSection DATA={DATA} />
                    </div>

                    {/* Footer */}
                    <div className="animate-fade-in stagger-6">
                        <Footer DATA={DATA} />
                    </div>
                </div>
            </div>
        </>
    );
}