import { useEffect, useRef } from "react";

const techSkills = [
  "HTML",
  "CSS",
  "Tailwind",
  "JavaScript",
  "React",
  "Git & GitHub",
  "Computer Network",
];

const softSkills = [
  "Communication",
  "Leadership",
  "Problem Solving",
  "Critical Thinking",
  "Creativity",
];

const Skills = () => {
  const techRef = useRef(null);
  const softRef = useRef(null);

  // Common auto-scroll hook
  const useAutoScroll = (ref, speed = 0.6) => {
    useEffect(() => {
      const el = ref.current;
      if (!el) return;

      let paused = false;
      const pause = () => (paused = true);
      const resume = () => (paused = false);

      el.addEventListener("mouseenter", pause);
      el.addEventListener("mouseleave", resume);
      el.addEventListener("touchstart", pause, { passive: true });
      el.addEventListener("touchend", resume, { passive: true });

      let x = 0;
      let raf;
      function animate() {
        if (!paused) {
          x += speed;
          el.scrollLeft = x;
          if (x >= el.scrollWidth / 2) {
            x = 0;
            el.scrollLeft = 0;
          }
        }
        raf = requestAnimationFrame(animate);
      }
      raf = requestAnimationFrame(animate);

      return () => {
        el.removeEventListener("mouseenter", pause);
        el.removeEventListener("mouseleave", resume);
        el.removeEventListener("touchstart", pause);
        el.removeEventListener("touchend", resume);
        cancelAnimationFrame(raf);
      };
    }, [ref, speed]);
  };

  // activate auto-scroll on both
  useAutoScroll(techRef, 0.6);
  useAutoScroll(softRef, 0.6);

  const cardStyle =
    "flex-shrink-0 min-w-[8rem] sm:min-w-[10rem] md:min-w-[12rem] \
     m-2 px-4 sm:px-5 md:px-6 py-3 sm:py-4 rounded-2xl \
     bg-gradient-to-br from-indigo-500 to-purple-500 text-white text-center \
     text-base sm:text-lg font-semibold shadow-lg inline-flex items-center justify-center";

  return (
    <section className="py-12 sm:py-16 bg-[#F0F4F8] text-[#1E3A8A]">
      <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl sm:text-3xl font-bold text-center mb-10">
          My Skills
        </h2>

        {/* Technical Skills */}
        <h3 className="text-lg sm:text-xl font-semibold mb-3">Technical</h3>
        <div
          ref={techRef}
          className="flex overflow-x-hidden no-scrollbar whitespace-nowrap relative"
        >
          <div className="flex">
            {techSkills.concat(techSkills).map((skill, i) => (
              <div key={i} className={cardStyle}>
                {skill}
              </div>
            ))}
          </div>
        </div>

        {/* Soft Skills (auto-scroll now) */}
        <h3 className="text-lg sm:text-xl font-semibold mt-12 mb-3">
          Soft Skills
        </h3>
        <div
          ref={softRef}
          className="flex overflow-x-hidden no-scrollbar whitespace-nowrap relative"
        >
          <div className="flex">
            {softSkills.concat(softSkills).map((skill, i) => (
              <div key={i} className={cardStyle}>
                {skill}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;

