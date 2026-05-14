import { useEffect, useMemo, useRef, useState, type MouseEvent } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { storyChapters, projects, proofMetrics, type Project } from '@/content/demo-lab';

gsap.registerPlugin(ScrollTrigger);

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
    <ul className="service-list" aria-label="Services">
      {services.map((service) => (
        <li key={service}>{service}</li>
      ))}
    </ul>
  );
}

function ProjectDetail({ project, onClose }: { project: Project; onClose: () => void }) {
  const figureClassName = [
    project.imageFit === 'cover' ? 'image-cover' : 'image-contained',
    project.imageSurface === 'light' ? 'image-surface-light' : 'image-surface-dark',
  ].join(' ');

  return (
    <aside className="project-detail" aria-label={`${project.name} case study`}>
      <button className="detail-close" type="button" onClick={onClose}>
        Close
      </button>
      <div className="detail-copy">
        <p className="section-kicker">{project.category}</p>
        <h3>{project.name}</h3>
        <p>{project.thesis}</p>
        <ProjectServices services={project.services} />
        {project.deployUrl && (
          <a
            className="primary-link"
            href={project.deployUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            Launch
            <span>&#8599;</span>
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
  const [selectedProjectId, setSelectedProjectId] = useState(projects[0].id);
  const selectedProject = useMemo(
    () => projects.find((project) => project.id === selectedProjectId) ?? projects[0],
    [selectedProjectId]
  );

  const scrollToSection = (event: MouseEvent<HTMLAnchorElement>, id: string) => {
    event.preventDefault();
    const target = document.getElementById(id);
    if (!target) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    target.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'start' });
    window.history.replaceState(null, '', `#${id}`);
  };

  useEffect(() => {
    document.title = 'Demo Lab | Digital Credibility Wall';
  }, []);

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
          { scale: 1.1, rotate: index % 2 === 0 ? -1.5 : 1.5 },
          { scale: 1, rotate: 0, duration: 0.42, ease: 'power1.out' },
          position
        );
        timeline?.fromTo(
          copy,
          { y: 32, autoAlpha: 0.35 },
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
      <div className="noise-layer" aria-hidden="true" />
      <nav className="top-nav" aria-label="Primary">
        <DemoLabWordmark />
        <div className="nav-actions">
          <a href="#story" onClick={(event) => scrollToSection(event, 'story')}>Story</a>
          <a href="#browse" onClick={(event) => scrollToSection(event, 'browse')}>Browse work</a>
        </div>
      </nav>

      <div className="progress-track" aria-hidden="true">
        <div ref={progressRef} className="progress-fill" />
      </div>

      <main>
        <section className="hero-installation" aria-labelledby="hero-title">
          <div className="hero-meta">
            <span>Expo installation / portfolio system</span>
            <span>Strategy. Design. Engineering.</span>
          </div>
          <div className="hero-grid">
            <div className="hero-copy">
              <p className="section-kicker">Demo Lab digital credibility wall</p>
              <h1 id="hero-title">A guided portfolio that behaves like proof.</h1>
              <p>
                Built for large monitors, tablet displays, and business-expo conversations where
                the first impression has to carry the room.
              </p>
              <a className="primary-link" href="#story" onClick={(event) => scrollToSection(event, 'story')}>
                Begin the sequence
                <span aria-hidden="true">+</span>
              </a>
            </div>
            <div className="hero-media-shell">
              <img src="./demo-lab/brand-hero.jpg" alt="Demo Lab brand world board" />
            </div>
          </div>
        </section>

        <section ref={storyRef} id="story" className="story-stage" aria-label="Guided portfolio story">
          <div className="story-pin">
            {storyChapters.map((chapter, index) => (
              <article
                className={`story-panel story-panel-${chapter.alignment}`}
                key={chapter.title}
                aria-label={`Story chapter ${index + 1}: ${chapter.title}`}
              >
                <div className="chapter-copy">
                  <p className="section-kicker">{chapter.eyebrow}</p>
                  <h2>{chapter.title}</h2>
                  <p>{chapter.body}</p>
                </div>
                <figure className="chapter-figure">
                  <img className="chapter-image" src={chapter.media} alt={chapter.mediaAlt} />
                </figure>
                <div className="chapter-metric">
                  <span>{chapter.metric}</span>
                  <small>{String(index + 1).padStart(2, '0')} / {String(storyChapters.length).padStart(2, '0')}</small>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="browse" className="browse-section" aria-labelledby="browse-title">
          <div className="browse-header">
            <div>
              <p className="section-kicker">Browse mode unlocked</p>
              <h2 id="browse-title">Select the proof story that matches the conversation.</h2>
            </div>
            <p>
              The wall becomes a tactile project browser after the guided sequence. Each project
              opens as a focused takeover instead of a crowded grid.
            </p>
          </div>

          <div className="metric-strip" aria-label="Portfolio system metrics">
            {proofMetrics.map((metric) => (
              <div key={metric.label}>
                <span>{metric.value}</span>
                <small>{metric.label}</small>
              </div>
            ))}
          </div>

          <div className="project-wall">
            <div className="project-index" role="list" aria-label="Projects">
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
            <ProjectDetail project={selectedProject} onClose={() => setSelectedProjectId(projects[0].id)} />
          </div>
        </section>
      </main>
    </div>
  );
}
