import { useEffect, useMemo, useRef, useState, type MouseEvent } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  capabilitySteps,
  projects,
  storyChapters,
  type Project,
} from '@/content/demo-lab';

gsap.registerPlugin(ScrollTrigger);

const IDLE_RESET_MS = 75_000;

function prefersReducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function DemoLabWordmark() {
  return (
    <a className="wordmark" href="#top" aria-label="Demo Lab home">
      <span>D</span>
      <span>E</span>
      <span>M</span>
      <span>O</span>
      <span>L</span>
      <span>A</span>
      <span>B</span>
    </a>
  );
}

function ProjectServices({ services }: { services: string[] }) {
  return (
    <ul className="service-list" aria-label="Capabilities demonstrated">
      {services.map((service) => (
        <li key={service}>{service}</li>
      ))}
    </ul>
  );
}

function ProjectDetail({ project }: { project: Project }) {
  const figureClassName = [
    project.imageFit === 'cover' ? 'image-cover' : 'image-contained',
    project.imageSurface === 'light' ? 'image-surface-light' : 'image-surface-dark',
  ].join(' ');

  return (
    <aside className="project-detail" aria-label={`${project.name} proof story`}>
      <div className="detail-copy">
        <p className="section-kicker">{project.category}</p>
        <h3>{project.name}</h3>
        {project.disclaimer && <p className="prototype-label">{project.disclaimer}</p>}
        <p>{project.thesis}</p>
        <ProjectServices services={project.services} />
        {project.assetUrl && project.assetLabel && (
          <a
            className="primary-link"
            href={project.assetUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            {project.assetLabel}
            <span aria-hidden="true">&#8599;</span>
          </a>
        )}
      </div>
      <figure className={figureClassName}>
        {project.video ? (
          <video
            key={project.id}
            aria-label={project.imageAlt}
            autoPlay
            loop
            muted
            playsInline
            poster={project.image}
            preload="metadata"
          >
            <source src={project.video} type="video/mp4" />
          </video>
        ) : (
          <img key={project.id} src={project.image} alt={project.imageAlt} loading="lazy" />
        )}
      </figure>
      <div className="detail-outcome">
        <span>{project.stat}</span>
        <p>{project.outcome}</p>
      </div>
    </aside>
  );
}

export default function DemoLabExperience() {
  const storyRef = useRef<HTMLElement | null>(null);
  const progressRef = useRef<HTMLDivElement | null>(null);
  const activeChapterRef = useRef(0);
  const [activeChapter, setActiveChapter] = useState(0);
  const [selectedProjectId, setSelectedProjectId] = useState(projects[0].id);
  const selectedProject = useMemo(
    () => projects.find((project) => project.id === selectedProjectId) ?? projects[0],
    [selectedProjectId]
  );

  const scrollToSection = (event: MouseEvent<HTMLAnchorElement>, id: string) => {
    event.preventDefault();
    const target = document.getElementById(id);
    if (!target) return;

    target.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'start' });
    window.history.replaceState(null, '', `#${id}`);
  };

  const scrollToChapter = (index: number) => {
    const story = storyRef.current;
    if (!story) return;

    const storyTop = window.scrollY + story.getBoundingClientRect().top;
    const scrollableDistance = Math.max(0, story.offsetHeight - window.innerHeight);
    const progress = storyChapters.length > 1 ? index / (storyChapters.length - 1) : 0;

    window.scrollTo({
      top: storyTop + scrollableDistance * progress,
      behavior: prefersReducedMotion() ? 'auto' : 'smooth',
    });
  };

  const resetExperience = () => {
    setSelectedProjectId(projects[0].id);
    activeChapterRef.current = 0;
    setActiveChapter(0);
    window.history.replaceState(null, '', window.location.pathname);
    const root = document.documentElement;
    root.style.scrollBehavior = 'auto';
    document.body.style.scrollBehavior = 'auto';
    const jumpToTop = () => {
      root.scrollTop = 0;
      document.body.scrollTop = 0;
      window.scrollTo(0, 0);
    };
    jumpToTop();
    window.requestAnimationFrame(() => {
      jumpToTop();
      window.requestAnimationFrame(jumpToTop);
    });
  };

  useEffect(() => {
    document.title = 'Demo Lab | Practical software for operational teams';
  }, []);

  useEffect(() => {
    let idleTimer = window.setTimeout(resetExperience, IDLE_RESET_MS);
    const activityEvents: Array<keyof WindowEventMap> = [
      'pointerdown',
      'keydown',
      'touchstart',
      'wheel',
    ];
    const restartIdleTimer = () => {
      window.clearTimeout(idleTimer);
      idleTimer = window.setTimeout(resetExperience, IDLE_RESET_MS);
    };

    activityEvents.forEach((eventName) => {
      window.addEventListener(eventName, restartIdleTimer, { passive: true });
    });

    return () => {
      window.clearTimeout(idleTimer);
      activityEvents.forEach((eventName) => {
        window.removeEventListener(eventName, restartIdleTimer);
      });
    };
  });

  useEffect(() => {
    const story = storyRef.current;
    if (!story) return;

    const desktopQuery = window.matchMedia('(min-width: 981px)');
    const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const panels = gsap.utils.toArray<HTMLElement>('.story-panel');
    const progressSetter = progressRef.current
      ? gsap.quickSetter(progressRef.current, 'scaleX')
      : undefined;
    let timeline: gsap.core.Timeline | undefined;

    const updateActiveChapter = (progress: number) => {
      const nextChapter = Math.min(
        storyChapters.length - 1,
        Math.floor(progress * storyChapters.length)
      );
      if (nextChapter !== activeChapterRef.current) {
        activeChapterRef.current = nextChapter;
        setActiveChapter(nextChapter);
      }
    };

    const resetStoryAnimation = () => {
      timeline?.kill();
      timeline = undefined;
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
      gsap.set(panels, { clearProps: 'all' });
    };

    const setupStoryAnimation = () => {
      resetStoryAnimation();

      if (reducedMotionQuery.matches || !desktopQuery.matches) {
        if (progressSetter) progressSetter(1);
        return;
      }

      if (progressSetter) progressSetter(0);
      gsap.set(panels, { autoAlpha: 0, y: 48, scale: 0.98 });
      gsap.set(panels[0], { autoAlpha: 1, y: 0, scale: 1 });

      timeline = gsap.timeline({
        scrollTrigger: {
          trigger: story,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.9,
          onUpdate: (self) => {
            if (progressSetter) progressSetter(self.progress);
            updateActiveChapter(self.progress);
          },
        },
      });

      panels.forEach((panel, index) => {
        const image = panel.querySelector('.chapter-image');
        const copy = panel.querySelector('.chapter-copy');
        const metric = panel.querySelector('.chapter-metric');
        const position = index;

        if (index > 0) {
          timeline?.to(
            panel,
            { autoAlpha: 1, y: 0, scale: 1, duration: 0.18, ease: 'power2.out' },
            position
          );
        }

        timeline?.fromTo(
          image,
          { scale: 1.08, rotate: index % 2 === 0 ? -1 : 1 },
          { scale: 1, rotate: 0, duration: 0.42, ease: 'power1.out' },
          position
        );
        timeline?.fromTo(
          copy,
          { y: 24, autoAlpha: 0.74 },
          { y: 0, autoAlpha: 1, duration: 0.22, ease: 'power2.out' },
          position + 0.03
        );
        timeline?.fromTo(
          metric,
          { y: 24, autoAlpha: 0 },
          { y: 0, autoAlpha: 1, duration: 0.22, ease: 'power2.out' },
          position + 0.08
        );

        if (index < panels.length - 1) {
          timeline?.to(
            panel,
            { autoAlpha: 0, y: -44, scale: 1.02, duration: 0.18, ease: 'power2.in' },
            position + 0.78
          );
        }
      });

      timeline.to({}, { duration: 0.2 });
      ScrollTrigger.refresh();
    };

    setupStoryAnimation();

    desktopQuery.addEventListener('change', setupStoryAnimation);
    reducedMotionQuery.addEventListener('change', setupStoryAnimation);

    return () => {
      desktopQuery.removeEventListener('change', setupStoryAnimation);
      reducedMotionQuery.removeEventListener('change', setupStoryAnimation);
      resetStoryAnimation();
      if (progressSetter) progressSetter(1);
    };
  }, []);

  return (
    <div id="top" className="experience-shell">
      <a className="skip-link" href="#main-content">Skip to content</a>
      <div className="noise-layer" aria-hidden="true" />
      <nav className="top-nav" aria-label="Primary">
        <DemoLabWordmark />
        <div className="nav-actions">
          <a href="#story" onClick={(event) => scrollToSection(event, 'story')}>How we work</a>
          <a href="#browse" onClick={(event) => scrollToSection(event, 'browse')}>Explore solutions</a>
          <button type="button" onClick={resetExperience}>Start over</button>
        </div>
      </nav>

      <div className="progress-track" aria-hidden="true">
        <div ref={progressRef} className="progress-fill" />
      </div>

      <main id="main-content">
        <section className="hero-installation" aria-labelledby="hero-title">
          <div className="hero-meta">
            <span>Industry Day / interactive experience</span>
            <span>Practical software for operational teams</span>
          </div>
          <div className="hero-grid">
            <div className="hero-copy">
              <p className="section-kicker">Demo Lab / Operational software</p>
              <h1 id="hero-title">Your in-house software team, without the overhead.</h1>
              <p>
                We learn how work gets done, connect fragmented information, and build practical
                systems that improve coordination, visibility, and reporting.
              </p>
              <a className="primary-link" href="#story" onClick={(event) => scrollToSection(event, 'story')}>
                Explore how we work
                <span aria-hidden="true">+</span>
              </a>
            </div>
            <div className="hero-media-shell hero-product-proof">
              <img
                src="./demo-lab/readiness-overview.jpg"
                alt="Capital Project Readiness Hub showing connected operational project records"
              />
              <div className="hero-proof-label">
                <span>Proof in practice</span>
                <strong>Capital Project Readiness Hub</strong>
                <small>Representative prototype · Sample operational data</small>
              </div>
            </div>
          </div>
        </section>

        <section ref={storyRef} id="story" className="story-stage" aria-label="How Demo Lab works">
          <div className="story-pin">
            {storyChapters.map((chapter, index) => (
              <article
                className={`story-panel story-panel-${chapter.alignment}`}
                key={chapter.title}
                aria-label={`Chapter ${index + 1}: ${chapter.title}`}
              >
                <div className="chapter-copy">
                  <p className="section-kicker">{chapter.eyebrow}</p>
                  <h2>{chapter.title}</h2>
                  <p>{chapter.body}</p>
                </div>
                <figure className={chapter.mediaFit === 'contain' ? 'chapter-figure image-contained' : 'chapter-figure'}>
                  <img className="chapter-image" src={chapter.media} alt={chapter.mediaAlt} />
                </figure>
                <div className="chapter-metric">
                  <span>{chapter.metric}</span>
                  <small>{String(index + 1).padStart(2, '0')} / {String(storyChapters.length).padStart(2, '0')}</small>
                </div>
              </article>
            ))}

            <nav className="story-chapter-nav" aria-label="How we work chapters">
              {storyChapters.map((chapter, index) => (
                <button
                  key={chapter.eyebrow}
                  type="button"
                  className={index === activeChapter ? 'is-active' : undefined}
                  onClick={() => scrollToChapter(index)}
                  aria-current={index === activeChapter ? 'step' : undefined}
                  aria-label={`Go to ${chapter.eyebrow.split('/')[1]?.trim()}`}
                >
                  <span>{String(index + 1).padStart(2, '0')}</span>
                  <small>{chapter.eyebrow.split('/')[1]?.trim()}</small>
                </button>
              ))}
            </nav>
          </div>
        </section>

        <section id="browse" className="browse-section" aria-labelledby="browse-title">
          <div className="browse-header">
            <div>
              <p className="section-kicker">Proof in practice</p>
              <h2 id="browse-title">Explore the work that matches the conversation.</h2>
            </div>
            <p>
              Start with the representative Capital Project Readiness Hub, then explore how Demo
              Lab assesses, implements, documents, and supports practical operational software.
            </p>
          </div>

          <div className="metric-strip" aria-label="Demo Lab delivery path">
            {capabilitySteps.map((step) => (
              <div key={step.label}>
                <span>{step.value}</span>
                <small>{step.label}</small>
              </div>
            ))}
          </div>

          <div className="project-wall">
            <div className="project-index" role="list" aria-label="Solutions and delivery proof">
              {projects.map((project) => (
                <button
                  key={project.id}
                  type="button"
                  className={project.id === selectedProject.id ? 'project-tile is-active' : 'project-tile'}
                  onClick={() => setSelectedProjectId(project.id)}
                  aria-pressed={project.id === selectedProject.id}
                >
                  <span>{project.category}</span>
                  <strong>{project.name}</strong>
                  <small>{project.stat}</small>
                </button>
              ))}
            </div>
            <ProjectDetail project={selectedProject} />
          </div>
        </section>
      </main>

      <footer className="experience-footer">
        <DemoLabWordmark />
        <p>Practical custom software for public-sector, utility, infrastructure, and operational teams.</p>
        <button type="button" onClick={resetExperience}>Return to beginning</button>
      </footer>
    </div>
  );
}
