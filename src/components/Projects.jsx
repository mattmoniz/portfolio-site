import { motion } from "framer-motion";
import { github } from "../assets";
import { SectionWrapper } from "../hoc";
import { projects } from "../constants";
import { fadeIn, textVariant } from "../utils/motion";
import { styles } from "../styles";

const ProjectCard = ({
  index,
  name,
  description,
  tags,
  image,
  source_code_link,
  project_url,
}) => {
  return (
    <motion.div variants={fadeIn("up", "spring", index * 0.35, 0.75)}>
      <div className="bg-tertiary p-4 sm:p-5 rounded-2xl sm:w-[360px] w-full mt-10 hover:bg-[#3a2148] transition-colors flex flex-col justify-between h-full">
        <div>
          <div className="relative w-full h-[230px]">
            <img
              src={image}
              alt={name}
              loading="lazy"
              className="w-full h-full object-cover rounded-2xl"
            />
          </div>
          <div className="mt-5 relative">
            <h3 className="text-white font-bold text-[24px]">{name}</h3>
            <p className="mt-2 text-secondary text-[14px] leading-relaxed">{description}</p>
          </div>
        </div>

        <div className="relative m-5">
          <div className="flex items-center justify-between gap-3">
            <a
              href={project_url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block text-white font-bold py-2 px-4 rounded cursor-pointer hover:bg-[#393356] border border-[#5b576e] transition-colors"
            >
              Visit Project
            </a>
            <a
              href={source_code_link}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View ${name} source code on GitHub`}
              title="View source on GitHub"
              className="bg-black border border-gray-200 hover:bg-[#393356] w-12 h-12 rounded-full flex justify-center items-center cursor-pointer transition-colors"
            >
              <img
                src={github}
                alt=""
                className="w-1/2 h-1/2 object-contain"
              />
            </a>
          </div>
          <div className="mt-4 flex flex-wrap gap-3">
            {tags.map((tag) => (
              <p key={tag.name} className={`text-[14px] ${tag.color}`}>
                #{tag.name}
              </p>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
};

const Projects = () => {
  return (
    <>
      <motion.div variants={textVariant()}>
        <h2 className={styles.sectionHeadText}>Projects.</h2>
      </motion.div>
      <div className="w-full flex">
        <motion.p
          variants={fadeIn("", "", 0.1, 1)}
          className="mt-3 text-secondary text-[17px] max-w-3xl leading-[30px]"
        >
          The following projects showcase my skills and experience through
          real-world examples of my work. Each project includes a brief
          description along with links to its code repository and live demo.
        </motion.p>
      </div>
      <div className="mt-20 flex flex-wrap gap-7">
        {projects.map((project, index) => (
          <ProjectCard key={project.name} {...project} index={index} />
        ))}
      </div>
    </>
  );
};

const WrappedProjects = SectionWrapper(Projects, "");
export default WrappedProjects;
