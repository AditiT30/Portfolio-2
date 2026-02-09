import FeaturedProjectCard from "./FeaturedProjectCard";
import SmallProjectCard from "./SmallProjectCard";
const ProjectsSection = ({DATA}) => (
    <section className="mb-12">
        <div className="mb-6">
            <h2
                className="text-2xl font-bold text-[#0047AB]"
                style={{ fontFamily: "'Outfit', sans-serif" }}
            >
                Projects
            </h2>
            <p className="text-sm text-gray-400 mt-1">
                Each project marks a step forward in my journey as a developer.
            </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/*<FeaturedProjectCard project={DATA.projects[0]} />*/}
            {DATA.projects.slice(0).map((p) => (
                <SmallProjectCard key={p.id} project={p} />
            ))}
        </div>
    </section>
);

export default ProjectsSection ;