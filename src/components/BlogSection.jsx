import BlogEntry from './BlogEntry.jsx';
const BlogSection = ({DATA}) => (
    <section className="mb-12">
        <div className="mb-6">
            <h2
                className="text-2xl font-bold text-gray-900"
                style={{ fontFamily: "'Outfit', sans-serif" }}
            >
                Blog
            </h2>
            <p className="text-sm text-gray-400 mt-1">
                Articles that help me deep dive into the tech world.
            </p>
        </div>
        <div className="flex flex-col gap-3">
            {DATA.blogs.map((blog) => (
                <BlogEntry key={blog.id} blog={blog} link={blog.link} />
            ))}
        </div>
    </section>
);
export default BlogSection;