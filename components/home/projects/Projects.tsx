import { SectionHeader } from "@/components/utils/SectionHeader";
import { Project } from "./Project";
import styles from "./projects.module.scss";

export const Projects = () => {
  return (
    <section className="section-wrapper" id="projects">
      <SectionHeader title="Projects" dir="r" />

      <div className={styles.projects}>
        {projects.map((project) => {
          return <Project key={project.title} {...project} />;
        })}
      </div>
    </section>
  );
};

const projects = [
  // {
  //   title: "The Prophet's Path",
  //   imgSrc: "/project-imgs/1.jpeg",
  //   code: "https://www.github.com",
  //   projectLink: "https://youtu.be/gWvvT17o35g",
  //   tech: ["Flutter", "Node.js", "Sytled Components","Yolo","Tensor Flow"],
  //   description:
  //     "The Prophet’s Path” is a machine-learning hybrid mobile app that will detect your mood via camera categorize it and then show you the numbers of Sunna Dua’s which will help you in that mood with more features like Qibla Direction, Tasbeeh Counter, Search by topic and Kid's videos",
  //   modalContent: (
  //     <>
  //       <p>
  //        Worked as a senior developer and created dynamic reusable components, integrated calendly, messaging and project management features.
  //       </p>
  //     </>
  //   ),
  // },
  {
    title: "StoryLoop",
    imgSrc: "/project-imgs/storyloop.webp",
    code: "https://github.com/",
    projectLink: "https://storyloop.com/",
    tech: ["Next.Js", "WordPress", "CloudFlare", "Redis", "PHP"],
    description:
      "Developed a content management platform that integrates a WordPress backend with a modern Next.js frontend, improving page load times and enabling rich storytelling features.",
    modalContent: (
      <>
        <p>Web Application</p>
      </>
    ),
  },
  {
    title: "Memvy",
    imgSrc: "/project-imgs/memvy.webp",
    code: "",
    projectLink: "https://memvy.com",
    tech: ["Next.Js", "Node.Js", "Redux-Saga"],
    description:
      "Developed a memory-sharing social platform with Next.js and Node.js, leveraging Redux-Saga to handle complex asynchronous state and enhance user interaction flow.",
    modalContent: (
      <>
        <p>Web Application</p>
      </>
    ),
  },
  {
    title: "PoloPackaging",
    imgSrc: "/project-imgs/polopackaging.png",
    code: "#",
    projectLink: "https://polopackaging.com",
    tech: ["WordPress", "PHP", "WooCommerce", "Elementor"],
    description:
      "Developed a responsive e-commerce platform for packaging products using WooCommerce and Elementor. Customized layouts, product pages, and user flows to enhance visual appeal and usability. Focused on showcasing product variations and optimizing performance for a seamless browsing experience across all devices.",
    modalContent: (
      <>
        <p>Web Application</p>
      </>
    ),
  },

  {
    title: "TriMente",
    imgSrc: "/project-imgs/trimente.png",
    code: "",
    projectLink: "https://trimente.net/",
    tech: ["WordPress", "PHP", "BoldBuilder", "WPForms"],
    description:
      "Developed a corporate website for a finance company to showcase its services and tools using a clean, responsive UI. Implemented a custom local tax calculator to provide real-time estimates based on user input. Focused on clear content structure, accessibility, and performance to support trust and usability.",
    modalContent: (
      <>
        <p>Web Application</p>
      </>
    ),
  },
  // {
  //   title: "Veloxy",
  //   imgSrc: "/project-imgs/2.png",
  //   code: "",
  //   projectLink: "",
  //   tech: ["Flutter", "Dart", "Apis Integration","Google map Api"],
  //   description:
  //     " A ride-booking app specially designed for patients offers users the convenience of booking a ride with just a few taps on their smartphones. Key features include real-time GPS tracking, multiple payment options, driver and vehicle information, and a rating system to ensure service quality.",
  //   modalContent: (
  //     <>
  //            <p>
  //            Flutter Mobile App Developer
  //       </p>
  //     </>
  //   ),
  // },
];
