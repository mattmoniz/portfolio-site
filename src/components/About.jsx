import { SectionWrapper } from "../hoc";

const About = () => {
  return (
    <div className="mt-20 text-secondary text-[17px] max-w-3xl leading-[30px] sm:ml-10">
      I&apos;m a skilled software developer with experience in JavaScript, React,
      Next.js, and modern frontend tooling like Vite and Tailwind CSS. I also have
      experience building component libraries and style guides with Storybook and
      Material UI. I&apos;m a quick learner who loves collaborating with teammates
      and clients to build clean, practical solutions to real-world problems.
    </div>
  );
};

const WrappedAbout = SectionWrapper(About, "about");
export default WrappedAbout;
