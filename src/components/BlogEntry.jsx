import {ArrowUpRight, BookOpen} from "lucide-react";
import Card from "./Card";
import Tag from "./Tag.jsx";
const BlogEntry = ({ blog , link }) => (
    <a href={link} ><Card className="group cursor-pointer">
        <div className="flex items-start justify-between gap-4">
            <div className="flex-1 min-w-0">
                <div className="flex items-center gap-3 mb-2 text-xs text-gray-400">
                    <span className="font-mono">{blog.date}</span>
                    <span>•</span>
                    <span className="flex items-center gap-1">
            <BookOpen size={12} />
                        {blog.readTime}
          </span>
                </div>
                <h3 className="text-base font-semibold text-gray-900 group-hover:text-emerald-600 transition-colors duration-300 mb-1">
                    {blog.title}
                </h3>
                <p className="text-sm text-gray-400 line-clamp-1">{blog.description}</p>
                <div className="flex gap-1.5 mt-3">
                    {blog.tags.map((tag) => (
                        <Tag key={tag} variant="blog">
                            {tag}
                        </Tag>
                    ))}
                </div>
            </div>
            <ArrowUpRight
                size={16}
                className="text-gray-200 group-hover:text-gray-900 transition-all duration-300 flex-shrink-0 mt-1"
            />
        </div>
    </Card>
    </a>

);
export default BlogEntry;