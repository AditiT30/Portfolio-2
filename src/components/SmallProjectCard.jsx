import Card from "./Card.jsx";
import Tag from "./Tag.jsx"
import {ArrowUpRight} from "lucide-react";
const SmallProjectCard = ({ project }) => (
    <a
        href={project.link}
        target="_blank"
        rel="noreferrer"
        className="group block h-full no-underline"
        aria-label={`Open ${project.title} on GitHub`}
    >
        <Card className="cursor-pointer flex flex-col justify-between h-full">
            <div>
                <div className="flex items-center justify-between mb-3">
                    <span className="text-xs text-gray-300 font-mono">{project.year}</span>
                    <ArrowUpRight
                        size={14}
                        className="text-gray-300 group-hover:text-gray-900 transition-all duration-300"
                    />
                </div>
                <h3 className="text-base font-semibold text-gray-900 mb-1 group-hover:text-emerald-600 transition-colors">
                    {project.title}
                </h3>
                <p className="text-xs text-gray-400 leading-relaxed line-clamp-2">
                    {project.description}
                </p>
            </div>
            <div className="flex gap-1.5 mt-3">
                {project.tags.slice(0, 2).map((tag) => (
                    <Tag key={tag}>{tag}</Tag>
                ))}
            </div>
        </Card>
    </a>
);
export default SmallProjectCard;
