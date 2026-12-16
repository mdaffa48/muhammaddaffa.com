import { useLayoutEffect, useRef, useState } from "react";
import { clsx } from "clsx";
import { useReducedMotion } from "framer-motion";
import { tabs, type WorkDemo, type WorkProject } from "../../data/data";

function Chevron({ open }: { open: boolean }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8"
      className={clsx("size-4 shrink-0 motion-safe:transition-transform", open && "rotate-90")}>
      <path d="m6 3.5 4.5 4.5L6 12.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

interface DirectoryRowProps {
  title: string;
  current: boolean;
  expanded?: boolean;
  image?: boolean;
  onSelect: () => void;
}

function DirectoryRow({ title, current, expanded, image, onSelect }: DirectoryRowProps) {
  return (
    <button type="button" aria-current={current || undefined} aria-expanded={expanded} onClick={onSelect}
      className={clsx("flex h-[var(--row-height)] w-full items-center gap-2 rounded-md px-2 text-left text-[15px] leading-5",
        current ? "bg-teal-200/15 font-bold text-teal-100 ring-1 ring-inset ring-teal-200/20"
          : "text-white/80 hover:bg-white/10 hover:text-white",
        expanded && !current && "font-bold text-white")}>
      {expanded !== undefined ? (
        <>
          <Chevron open={expanded} />
          <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor"
            className={clsx("size-[18px] shrink-0", expanded || current ? "text-teal-200" : "text-slate-400")}>
            <path d={expanded
              ? "M2 5a2 2 0 0 1 2-2h5l3 3h8a2 2 0 0 1 2 2H6a2 2 0 0 0-2 1.6L2 18zM6 10h18l-2.5 9a2 2 0 0 1-2 1.5H3z"
              : "M2 5a2 2 0 0 1 2-2h5l3 3h8a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2z"} />
          </svg>
        </>
      ) : (
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7"
          className="size-[18px] shrink-0 opacity-80">
          <rect x="3" y="4" width="18" height="16" rx="3" />
          {image ? <path d="m4 17 5-6 4 4 3-3 5 5M16 8h2" /> : <path d="m10 9 5 3-5 3z" fill="currentColor" strokeLinejoin="round" />}
        </svg>
      )}
      {title}
    </button>
  );
}

export default function Works() {
  const [project, setProject] = useState(tabs[0]);
  const [{ demo, playId }, setSelection] = useState({ demo: project.content[0], playId: 0 });
  const [expanded, setExpanded] = useState(true);
  const [openFolder, setOpenFolder] = useState<WorkDemo | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const mobileToggle = useRef<HTMLButtonElement>(null);
  const player = useRef<HTMLVideoElement>(null);
  const autoplayMuted = useRef(false);
  const sound = useRef({ muted: false, volume: 0.1 });
  const reduceMotion = useReducedMotion();
  const parent = project.content.find(entry => entry.folder?.demos.includes(demo));

  useLayoutEffect(() => {
    const video = player.current;
    if (!video) return;

    video.volume = sound.current.volume;
    if (!demo.hasAudio) return;

    autoplayMuted.current = false;
    video.muted = sound.current.muted;
    if (!playId && reduceMotion) return;

    video.play().catch(error => {
      if (error.name === "NotAllowedError" && player.current === video && !video.muted) {
        autoplayMuted.current = true;
        video.muted = true;
        return video.play();
      }
      throw error;
    }).catch(error => {
      if (error.name !== "AbortError" && error.name !== "NotAllowedError") console.error(error);
    });
  }, [demo, playId, reduceMotion]);

  function closeMobileDirectory() {
    if (mobileOpen) {
      setMobileOpen(false);
      mobileToggle.current?.focus();
    }
  }

  function showDemo(next: WorkDemo) {
    setSelection(previous => ({ demo: next, playId: previous.playId + 1 }));
  }

  function selectProject(next: WorkProject) {
    const opening = next !== project || !expanded;
    setExpanded(opening);
    if (opening || next.content.length === 1) {
      setProject(next);
      setOpenFolder(null);
      showDemo(next.content[0]);
    }
    if (next.content.length === 1) closeMobileDirectory();
  }

  function selectEntry(entry: WorkDemo, parentEntry?: WorkDemo) {
    if (!entry.folder) {
      setOpenFolder(parentEntry ?? null);
      showDemo(entry);
      return closeMobileDirectory();
    }
    setOpenFolder(openFolder === entry ? null : entry);
    if (openFolder !== entry) showDemo(entry);
  }

  return (
    <main className="relative flex min-h-screen flex-col md:justify-center gap-6 bg-[#131310] px-3 pb-6 pt-5 text-white sm:px-6 md:py-20">
      <a href="/" className="self-start text-lg text-white/85 md:absolute md:left-6 md:top-4">← back</a>
      <h1 className="sr-only">Selected work</h1>
      <section className="mx-auto grid w-full max-w-screen-xl gap-5 rounded-lg bg-gradient-to-r from-[#0e474d] to-[#853637] p-4 md:grid-cols-[17.75rem_minmax(0,1fr)] md:bg-gradient-to-br md:from-[#0A7E8A] md:from-10% md:to-[#f05c62] lg:gap-8 lg:p-8">
        <nav aria-label="Projects" className="manrope flex min-w-0 flex-col rounded-lg bg-[#10191e]/90 shadow-sm md:min-h-96">
          <div className="hidden px-4 py-3 text-sm font-bold md:block">Projects</div>
          <button type="button" ref={mobileToggle} aria-expanded={mobileOpen} aria-controls="projects"
            onClick={() => setMobileOpen(!mobileOpen)} className="flex items-center justify-between px-4 py-3 font-bold md:hidden">
            Projects <Chevron open={mobileOpen} />
          </button>
          <ul id="projects" className={clsx("work-directory max-h-[60dvh] overflow-y-auto border-t border-white/10 p-2 md:block md:max-h-none md:flex-1 md:basis-0", !mobileOpen && "hidden")}>
            {tabs.map(tab => {
              const active = tab === project;
              const single = tab.content.length === 1;
              const open = active && expanded && !single;
              return (
                <li key={tab.id}>
                  <DirectoryRow title={tab.title} current={active && !open} image={!tab.content[0].video}
                    expanded={single ? undefined : open} onSelect={() => selectProject(tab)} />
                  {open && (
                    <ul className="work-branch">
                      {tab.content.map(entry => (
                        <li key={entry.id}>
                          <DirectoryRow title={entry.folder?.title ?? entry.title} image={!entry.video}
                            current={entry === demo || (entry === parent && openFolder !== entry)}
                            expanded={entry.folder && openFolder === entry} onSelect={() => selectEntry(entry)} />
                          {entry.folder && openFolder === entry && (
                            <ul className="work-branch">
                              {entry.folder.demos.map(child => (
                                <li key={child.id}>
                                  <DirectoryRow title={child.title} current={child === demo} image={!child.video}
                                    onSelect={() => selectEntry(child, entry)} />
                                </li>
                              ))}
                            </ul>
                          )}
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              );
            })}
          </ul>
        </nav>
        <div className="min-w-0 space-y-4">
          <h2 className="flex flex-wrap items-baseline gap-x-3 gap-y-1" aria-live="polite">
            <span className="unbounded text-xl font-bold lg:text-3xl">{project.title}</span>
            {project.content.length > 1 && (
              <span className="manrope inline-flex items-center gap-2 font-semibold">
                <span className="text-white/60">/</span>
                {parent && <>{parent.folder?.title} <span className="text-white/60">/</span></>}
                {demo.title}
              </span>
            )}
            {demo.href && <a href={demo.href} target="_blank" rel="noopener noreferrer" className="ml-auto text-sm underline">View on SpigotMC</a>}
          </h2>
          <figure className="aspect-video overflow-hidden rounded-lg bg-[#131310]">
            {demo.video ? (
              <video ref={player} key={playId} src={demo.video} poster={demo.img} aria-label={demo.alt} controls playsInline loop
                muted={!demo.hasAudio} autoPlay={!demo.hasAudio && (playId > 0 || !reduceMotion)}
                onVolumeChange={event => {
                  if (!demo.hasAudio) return;
                  const { muted, volume } = event.currentTarget;
                  if (autoplayMuted.current && muted) return;
                  autoplayMuted.current = false;
                  sound.current = { muted, volume };
                }}
                className="size-full object-contain" />
            ) : (
              <img src={demo.img} alt={demo.alt} className="size-full object-contain" />
            )}
          </figure>
          <ul aria-label="Tags" className="flex flex-wrap gap-x-3 rounded-md bg-black/45 p-4 text-sm text-white/90">
            {demo.tags.map(tag => <li key={tag}>{tag}</li>)}
          </ul>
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
