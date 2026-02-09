import {ArrowUpRight} from "lucide-react";
import Card from "./Card";
import Tag from "./Tag";
const FeaturedProjectCard = ({ project }) => (
    <Card
        className="group col-span-1 sm:col-span-2 overflow-hidden cursor-pointer"
        padding={false}
    >
        <div className="p-6 pb-0">
            <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                    <span className="text-xs text-gray-300 font-mono">{project.year}</span>
                    <div className="flex gap-1.5">
                        {project.tags.map((tag) => (
                            <Tag key={tag}>{tag}</Tag>
                        ))}
                    </div>
                </div>
                <ArrowUpRight
                    size={16}
                    className="text-gray-300 group-hover:text-gray-900 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-300"
                />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-1 group-hover:text-emerald-600 transition-colors duration-300">
                {project.title}
            </h3>
            <p className="text-sm text-gray-400 leading-relaxed">{project.description}</p>
        </div>
        <div
            className="mt-5 mx-6 rounded-t-2xl h-36 flex items-center justify-center text-5xl"
            style={{ backgroundColor: project.color }}
        >
            {project.image}
        </div>
    </Card>
);
export default FeaturedProjectCard;