import { useState } from "react";
import { useReducedMotion } from "framer-motion";
import { tabs } from "../../data/data";

export default function Works() {
  const [project, setProject] = useState(tabs[0]);
  const [demoIndex, setDemoIndex] = useState(0);
  const reduceMotion = useReducedMotion();
  const demo = project.content[demoIndex];

  function selectProject(next: typeof project) {
    if (next.id !== project.id) {
      setProject(next);
      setDemoIndex(0);
    }
  }

  return (
    <main className="relative flex min-h-screen flex-col justify-center gap-6 bg-[#131310] px-3 pb-6 pt-5 text-white sm:px-6 md:py-20">
      <a href="/" className="self-start text-lg text-white/85 md:absolute md:left-6 md:top-4">← back</a>
      <h1 className="sr-only">Selected work</h1>
      <section className="mx-auto grid w-full max-w-screen-xl gap-5 rounded-lg bg-gradient-to-r from-[#0e474d] to-[#853637] p-4 md:grid-cols-[minmax(11rem,15rem)_minmax(0,1fr)] md:gap-8 md:bg-gradient-to-br md:from-[#0A7E8A] md:from-10% md:to-[#f05c62] md:p-8">
        <aside aria-label="Projects">
          <ul className="unbounded hidden space-y-2 font-light md:block">
            {tabs.map(tab => (
              <li key={tab.id}>
                <button type="button" aria-pressed={tab.id === project.id} onClick={() => selectProject(tab)}
                  className={`relative min-h-11 text-left ${tab.id === project.id ? "table__label__active" : "text-white/85 hover:text-white"}`}>
                  {tab.title}
                </button>
              </li>
            ))}
          </ul>
          <label className="block space-y-1 md:hidden">
            <span className="text-sm">Project</span>
            <select value={project.id} onChange={event => selectProject(tabs[event.target.selectedIndex])}
              className="block min-h-11 w-full rounded-md border border-white/40 bg-[#183f43] px-3 text-lg">
              {tabs.map(tab => <option key={tab.id} value={tab.id}>{tab.title}</option>)}
            </select>
          </label>
        </aside>
        <div className="min-w-0 space-y-4">
          <h2 className="unbounded hidden text-3xl font-bold md:block">{project.title}</h2>
          {project.content.length > 1 && (
            <fieldset className="flex min-w-0 flex-wrap gap-x-6 border-b border-white/40">
              <legend className="sr-only">{project.title} demos</legend>
              {project.content.map((entry, index) => (
                <label key={entry.id} className="relative cursor-pointer">
                  <input type="radio" name="work-demo" checked={demoIndex === index} onChange={() => setDemoIndex(index)} className="peer sr-only" />
                  <span className="inline-flex min-h-11 items-center border-b-[3px] border-transparent peer-checked:border-white peer-checked:font-bold peer-focus-visible:outline peer-focus-visible:outline-2">
                    {entry.title}
                  </span>
                </label>
              ))}
            </fieldset>
          )}
          <figure className="aspect-video overflow-hidden rounded-lg bg-[#131310]">
            {demo.video ? (
              <video key={demo.video} src={demo.video} poster={demo.img} aria-label={demo.alt} controls muted playsInline loop
                preload={demo.img ? "none" : "metadata"} autoPlay={!reduceMotion && project.content.length === 1} className="size-full object-contain" />
            ) : (
              <img src={demo.img} alt={demo.alt} className="size-full object-contain" />
            )}
          </figure>
          <div className="space-y-2 rounded-md bg-black/45 p-4">
            <p className="max-w-prose">{demo.description}</p>
            <ul aria-label="Tags" className="flex flex-wrap gap-x-3 text-sm text-white/90">
              {demo.tags.map(tag => <li key={tag}>{tag}</li>)}
            </ul>
            {demo.href && <a href={demo.href} target="_blank" rel="noopener noreferrer" className="inline-block underline">See more about {project.title}</a>}
          </div>
        </div>
      </section>
      <div className="contact__info md:ml-0 flex flex-col md:flex-row md:items-center gap-3">
      <figure className="flex items-center text-white/85 text-lg gap-2">
            <svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24">
              <path fill="currentColor" d="M2 6a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2zm3.519 0L12 11.671L18.481 6zM20 7.329l-7.341 6.424a1 1 0 0 1-1.318 0L4 7.329V18h16z" />
            </svg>
            <p id="email__mobile">muhammaddaffa912@gmail.com</p>
          </figure>

          <figure className="flex items-center text-white/85 text-lg gap-2">
            <svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24">
              <path fill="currentColor" d="M12 0c-6.627 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.399.6.111.818-.261.818-.579v-2.175c-3.338.728-4.04-1.607-4.04-1.607-.545-1.379-1.333-1.748-1.333-1.748-1.088-.744.082-.729.082-.729 1.204.085 1.834 1.288 1.834 1.288 1.07 1.834 2.809 1.303 3.495.998.108-.774.419-1.303.76-1.603-2.664-.302-5.464-1.332-5.464-5.933 0-1.312.468-2.381 1.238-3.219-.124-.302-.536-1.524.118-3.178 0 0 1.008-.323 3.303 1.229a11.443 11.443 0 0 1 3.003-.404c1.02.004 2.044.137 3.003.404 2.295-1.552 3.303-1.229 3.303-1.229.656 1.654.242 2.876.118 3.178.77.838 1.238 1.907 1.238 3.219 0 4.616-2.804 5.628-5.476 5.926.43.373.818 1.107.818 2.233v3.29c0 .318.216.693.825.575 4.77-1.602 8.208-6.1 8.208-11.402 0-6.627-5.373-12-12-12z" />
            </svg>
            <a href="https://github.com/mdaffa48" target="_blank" id="github__mobile">mdaffa48</a>
          </figure>

          <figure className="flex items-center text-white/85 text-lg gap-2">
            <svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24">
              <path
                fill="currentColor"
                d="M19.27 5.33C17.94 4.71 16.5 4.26 15 4a.09.09 0 0 0-.07.03c-.18.33-.39.76-.53 1.09a16.09 16.09 0 0 0-4.8 0c-.14-.34-.35-.76-.54-1.09c-.01-.02-.04-.03-.07-.03c-1.5.26-2.93.71-4.27 1.33c-.01 0-.02.01-.03.02c-2.72 4.07-3.47 8.03-3.1 11.95c0 .02.01.04.03.05c1.8 1.32 3.53 2.12 5.24 2.65c.03.01.06 0 .07-.02c.4-.55.76-1.13 1.07-1.74c.02-.04 0-.08-.04-.09c-.57-.22-1.11-.48-1.64-.78c-.04-.02-.04-.08-.01-.11c.11-.08.22-.17.33-.25c.02-.02.05-.02.07-.01c3.44 1.57 7.15 1.57 10.55 0c.02-.01.05-.01.07.01c.11.09.22.17.33.26c.04.03.04.09-.01.11c-.52.31-1.07.56-1.64.78c-.04.01-.05.06-.04.09c.32.61.68 1.19 1.07 1.74c.03.01.06.02.09.01c1.72-.53 3.45-1.33 5.25-2.65c.02-.01.03-.03.03-.05c.44-4.53-.73-8.46-3.1-11.95c-.01-.01-.02-.02-.04-.02M8.52 14.91c-1.03 0-1.89-.95-1.89-2.12s.84-2.12 1.89-2.12c1.06 0 1.9.96 1.89 2.12c0 1.17-.84 2.12-1.89 2.12m6.97 0c-1.03 0-1.89-.95-1.89-2.12s.84-2.12 1.89-2.12c1.06 0 1.9.96 1.89 2.12c0 1.17-.83 2.12-1.89 2.12"
              />
            </svg>
            <a href="https://muhammaddaffa.com/discord" target="_blank" id="email__mobile">aglerr</a>
          </figure>
      </div>
    </main>
  );
}
