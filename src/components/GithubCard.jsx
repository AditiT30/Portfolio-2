import {GitCommit, Github} from "lucide-react";
import Card from "./Card";
const GithubCard = ({DATA}) => (
    <Card className="group col-span-1 sm:col-span-2 flex flex-col justify-between">
        <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2 text-gray-400">
                <Github size={14} />
                <span className="text-xs font-medium uppercase tracking-wider">GitHub Activity</span>
            </div>
            <span className="text-xs text-gray-300 font-mono">{DATA.github.lastCommitTime}</span>
        </div>
        <div className="flex items-center gap-2 mb-4 p-3 bg-gray-50 rounded-xl">
            <GitCommit size={14} className="text-gray-400 flex-shrink-0" />
            <code className="text-xs text-gray-600 truncate">{DATA.github.lastCommit}</code>
        </div>
        <div className="flex items-end gap-[3px] h-10">
            {DATA.github.contributions.map((val, i) => (
                <div
                    key={i}
                    className="flex-1 rounded-sm transition-all duration-200"
                    style={{
                        height: `${(val / 5) * 100}%`,
                        backgroundColor: `rgba(16, 185, 129, ${0.15 + val * 0.17})`,
                    }}
                />
            ))}
        </div>
    </Card>
);
export default GithubCard;