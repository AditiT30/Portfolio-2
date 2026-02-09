import {Code2} from "lucide-react";
import Card from "./Card.jsx";
const TechStackCard = ({DATA}) => (
    <Card className="col-span-1 sm:col-span-2">
        <div className="flex items-center gap-2 text-gray-400 mb-4">
            <Code2 size={14} />
            <span className="text-xs font-medium uppercase tracking-wider">Tech Stack</span>
        </div>
        <p className="text-sm text-gray-400 mb-4">
            Primarily focused on the JavaScript ecosystem, but always exploring new technologies.
        </p>
        <div className="flex flex-wrap gap-2">
            {DATA.techStack.map((tech) => (
                <span
                    key={tech}
                    className="px-3 py-1.5 text-xs font-medium text-gray-600 bg-gray-50 rounded-full border border-gray-100 hover:bg-gray-100 hover:text-gray-900 transition-colors duration-200 cursor-default"
                >
          {tech}
        </span>
            ))}
        </div>
    </Card>
);
export default TechStackCard;