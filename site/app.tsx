import { startTransition, useEffect, useRef, useState, type ReactNode } from "react";
import {
  GlassMenu,
  GlassMenuHeading,
  GlassMenuItem,
  GlassMenuPopup,
  GlassMenuTrigger,
  GlassScene,
  GlassSegmented,
  GlassSegmentedItem,
  GlassSlider,
} from "liquidui/react";
import { PHOTOS } from "../examples/shared/photos";
import { Code, Text } from "./code";
import { contentOf, load, warm, type Content } from "./content";
import { Backdrop, Grounds, type Ground } from "./grounds";
import { Hero } from "./hero";
import { NoGlass } from "./no-glass";
import { PAGES, SECTIONS, type Page } from "./pages";
import { fetchPhoto } from "./photo";
import { early } from "./early";
import { relight, turn } from "./turn";

/** Beside the docs once they are published (see `site:build`). */
const PHOTO_LIBRARY = "./library/";
const REPO = "https://github.com/Leo66Gao/Liquid-Glass";
const INSTALL = "npm install github:Leo66Gao/Liquid-Glass";
const START = `import { GlassButton, GlassScene } from "liquidui/react";

export function App() {
  return (
    <GlassScene style={{ minHeight: "100dvh", fontFamily: "system-ui, sans-serif" }}>
      <main style={{ minHeight: "100dvh", padding: 40, background: "linear-gradient(120deg, #ff7ab8, #7a5cff, #20b8ff)" }}>
        <GlassButton onClick={() => alert("Hello!")}>Hello</GlassButton>
      </main>
    </GlassScene>
  );
}`;

const ANDROID = `setContent {
    GlassScene(
        background = { Image(painterResource(R.drawable.photo), null, Modifier.fillMaxSize(), contentScale = ContentScale.Crop) },
        bars = {
            var tab by remember { mutableIntStateOf(0) }
            GlassTabBar(
                listOf(GlassTab("Home", GlassIcon.Home), GlassTab("You", GlassIcon.Person)),
                tab, { tab = it }, Modifier.align(Alignment.BottomCenter).padding(21.dp),
            )
        },
    ) {
        GlassButton("Today", {}, Modifier.align(Alignment.Center), prominent = true)
    }
}`;

const looks = {
  platform: { label: "Mac or iPhone", mac: "Mac", ios: "iPhone" },
  material: { label: "Kind of glass", regular: "Regular", clear: "Clear" },
  appearance: { label: "Light or dark", light: "Light", dark: "Dark" },
} as const;
export interface Look {
  platform: "mac" | "ios";
  material: "regular" | "clear";
  appearance: "light" | "dark";
}

/** How tinted all glass is. The thumb goes first: the page's glass follows as fast as it can. */
function Amount({ value, onChange }: { value: number; onChange: (value: number) => void }) {
  const [shown, setShown] = useState(value);
  const change = (next: number) => {
    setShown(next);
    startTransition(() => onChange(next));
  };
  return <GlassSlider aria-labelledby="amount" min={0} max={1} step={0.01} value={shown} onValueChange={change} />;
}

/** The pages that aren't about one component. */
const TITLES: Record<string, string> = { start: "Getting started", android: "Android", all: "All components" };

/** A demo over its photo. */
type Stage = (photo: Page["photo"], children: ReactNode, big?: boolean) => ReactNode;

/** The page the address asks for: "" is the overview. */
export const readRoute = () => location.hash.replace(/^#\/?/, "");

/** Too long to fade into with a picture (see turn.ts). */
const LONG_PAGES = new Set(["", "all"]);

/** How long the last page stays for a photo that is still on its way, ms. */
const PHOTO_PATIENCE = 600;

/**
 * The page to show, and the one asked for. Its code and photo are loaded first: until then the last
 * page stays.
 */
function useRoute(first: string) {
  const [route, setRoute] = useState(first);
  const [asked, setAsked] = useState(first);
  useEffect(() => {
    const show = (next: string) => {
      void turn(() => {
        setRoute(next);
        scrollTo(0, 0);
      }, LONG_PAGES.has(next));
    };
    const change = () => {
      const next = readRoute();
      setAsked(next);
      const photo = PAGES.find(({ id }) => id === next)?.photo;
      const late = new Promise((resolve) => setTimeout(resolve, PHOTO_PATIENCE));
      const seen = photo && Promise.race([fetchPhoto(photo), late]);
      Promise.all([load(next), seen]).then(
        () => readRoute() === next && show(next),
        // The site was published again and the old files are gone.
        () => location.reload(),
      );
    };
    // The address may have changed while the first page loaded.
    if (readRoute() !== first) change();
    addEventListener("hashchange", change);
    return () => removeEventListener("hashchange", change);
  }, [first]);
  return { route, asked };
}

export function App({ route: firstRoute, look: firstLook }: { route: string; look: Look }) {
  const { route, asked } = useRoute(firstRoute);
  const [look, setLook] = useState(firstLook);
  // Each page has a photo that suits it, until the reader picks a background for all of them.
  const [ground, setGround] = useState<Ground | null>(null);
  // Apple's own setting: 0 is clear, 1 is tinted, and a Mac starts halfway.
  const [tintAmount, setTintAmount] = useState(() => early("amount", 0.5));
  const page = PAGES.find(({ id }) => id === route);
  const title = page?.title ?? TITLES[route] ?? "Overview";
  const heading = useRef<HTMLHeadingElement>(null);
  const first = useRef(true);
  useEffect(() => {
    document.title = `${title} · LiquidUI`;
    // After following a link, reading starts at the new page's title.
    if (!first.current) heading.current?.focus({ preventScroll: true });
    first.current = false;
  }, [title]);

  // A page's code and photo start loading as the pointer or finger reaches its link.
  const reach = (event: { target: EventTarget }) => {
    const link = event.target instanceof Element && event.target.closest<HTMLAnchorElement>('a[href^="#/"]');
    if (link) warm(link.hash.replace(/^#\/?/, ""));
  };

  const change = (key: keyof Look, value: string) => {
    const apply = () => setLook((look) => ({ ...look, [key]: value }));
    if (key === "appearance") relight(apply);
    else apply();
  };

  const plainStage: Stage = (photo, children, big = false) => (
    <div className="stage" data-big={big || undefined}>
      <Backdrop ground={ground ?? photo} />
      <div className="demo">{children}</div>
    </div>
  );
  /** The reader's own choices, for the demos after them. */
  const controls = (photo: Page["photo"] | null) => (
    <>
      <Grounds ground={ground ?? photo} onChange={setGround} />
      <div className="looks">
        {(Object.keys(looks) as (keyof Look)[]).map((key) => {
          const { label, ...choices } = looks[key];
          return (
            <GlassSegmented key={key} kind="radio" aria-label={label} value={look[key]} material="regular" onValueChange={(value) => change(key, value)}>
              {Object.entries(choices).map(([value, name]) => <GlassSegmentedItem key={value} value={value}>{name}</GlassSegmentedItem>)}
            </GlassSegmented>
          );
        })}
      </div>
      <div className="amount">
        <span id="amount">Liquid Glass</span>
        <div>
          <Amount value={tintAmount} onChange={setTintAmount} />
          <span aria-hidden="true">Clear</span>
          <span aria-hidden="true">Tinted</span>
        </div>
      </div>
    </>
  );
  const stage: Stage = (photo, children, big) => (
    <>
      {plainStage(photo, children, big)}
      {controls(photo)}
    </>
  );

  return (
    <GlassScene className="site" data-theme={look.appearance} {...look} tintAmount={tintAmount} backdrop={look.appearance === "dark" ? "#000" : "#fff"} onPointerOver={reach} onFocus={reach}>
      <header>
        <a className="name" href="#/">LiquidUI</a>
        <GlassMenu>
          <GlassMenuTrigger className="pages">Components</GlassMenuTrigger>
          <GlassMenuPopup width={240} aria-label="Pages">
            <GlassMenuItem current={!route} onSelect={() => { location.hash = "#/"; }}>Overview</GlassMenuItem>
            <GlassMenuItem current={route === "start"} onSelect={() => { location.hash = "#/start"; }}>Getting started</GlassMenuItem>
            <GlassMenuItem current={route === "android"} onSelect={() => { location.hash = "#/android"; }}>Android</GlassMenuItem>
            <GlassMenuItem current={route === "all"} onSelect={() => { location.hash = "#/all"; }}>All components</GlassMenuItem>
            {SECTIONS.map((section) => (
              <div key={section.title} role="group" aria-label={section.title}>
                <GlassMenuHeading>{section.title}</GlassMenuHeading>
                {section.pages.map(({ id, title }) => (
                  <GlassMenuItem key={id} current={id === route} onSelect={() => { location.hash = `#/${id}`; }}>{title}</GlassMenuItem>
                ))}
              </div>
            ))}
            <div role="group" aria-label="More">
              <GlassMenuHeading>More</GlassMenuHeading>
              <GlassMenuItem onSelect={() => { location.href = PHOTO_LIBRARY; }}>Scrolling test</GlassMenuItem>
              <GlassMenuItem onSelect={() => { location.href = REPO; }}>GitHub</GlassMenuItem>
            </div>
          </GlassMenuPopup>
        </GlassMenu>
      </header>

      <nav aria-label="Pages">
        <a className="name" href="#/">LiquidUI</a>
        <ul>
          <Link id="" route={asked}>Overview</Link>
          <Link id="start" route={asked}>Getting started</Link>
          <Link id="android" route={asked}>Android</Link>
          <Link id="all" route={asked}>All components</Link>
        </ul>
        {SECTIONS.map((section) => (
          <section key={section.title}>
            <h2>{section.title}</h2>
            <ul>{section.pages.map(({ id, title }) => <Link key={id} id={id} route={asked}>{title}</Link>)}</ul>
          </section>
        ))}
        <section>
          <h2>More</h2>
          <ul>
            <li><a href={PHOTO_LIBRARY}>Scrolling test</a></li>
            <li><a href={REPO}>GitHub</a></li>
          </ul>
        </section>
      </nav>

      <main>
        <NoGlass />
        <h1 ref={heading} tabIndex={-1}>{page || TITLES[route] ? title : "Liquid Glass for the web"}</h1>
        {page ? <Component key={page.id} page={page} stage={stage} /> : route === "start" ? <Start /> : route === "android" ? <Android /> : route === "all" ? <All stage={plainStage} controls={controls(null)} /> : (
          <>
            <p className="about">Matched to macOS and iOS, piece by piece. Every page here is live: press, drag and hold anything.</p>
            {stage("pier", <Hero />, true)}
            <Code label="Install">{INSTALL}</Code>
            <p>Then wrap your app in a <code>GlassScene</code>: <a href="#/start">Getting started</a> shows how.</p>
            {SECTIONS.map((section) => (
              <section key={section.title}>
                <h2>{section.title}</h2>
                <ul className="index">
                  {section.pages.map(({ id, title, about }) => (
                    <li key={id}><a href={`#/${id}`}><strong>{title}</strong><span>{about}</span></a></li>
                  ))}
                </ul>
              </section>
            ))}
            <footer>
              Photos from Unsplash by {PHOTOS.map(({ by, page: link }, index) => (
                <span key={by}>{index ? ", " : ""}<a href={link}>{by}</a></span>
              ))}. This project isn't made or endorsed by Apple.
            </footer>
          </>
        )}
      </main>
      <div className="veil" data-lg-ignore="" aria-hidden="true" />
    </GlassScene>
  );
}

function Link({ id, route, children }: { id: string; route: string; children: ReactNode }) {
  return <li><a href={`#/${id}`} aria-current={id === route ? "page" : undefined}>{children}</a></li>;
}

function Component({ page, stage }: { page: Page; stage: Stage }) {
  const { Demo, source, props } = contentOf(page.id);
  const all = PAGES;
  const next = all[(all.indexOf(page) + 1) % all.length]!;
  return (
    <>
      <p className="about">{page.about}</p>
      {stage(page.photo, <Demo />)}
      <ul className="notes">{page.notes.map((note) => <li key={note}><Text>{note}</Text></li>)}</ul>
      <Code>{source}</Code>
      <h2>Props</h2>
      <Props page={page} props={props} />
      <p className="next"><a href={`#/${next.id}`}>Next: {next.title}</a></p>
    </>
  );
}

function Props({ page, props }: { page: Page; props: Content["props"] }) {
  return page.props.map((name) => (
    <section key={name} className="props">
      <h3>{name.replace(/(Own)?Props$/, "")}</h3>
      <dl>
        {props[name]!.map((prop) => (
          <div key={prop.name}>
            <dt><code>{prop.name}</code>{prop.required && <em>required</em>}</dt>
            <dd>{prop.about && <p><Text>{prop.about}</Text></p>}<code>{prop.type}</code></dd>
          </div>
        ))}
      </dl>
    </section>
  ));
}

/** Every component on one page. */
function All({ stage, controls }: { stage: Stage; controls: ReactNode }) {
  return (
    <>
      <p className="about">Every component, live, on one page.</p>
      {controls}
      {SECTIONS.map((section) => (
        <section key={section.title} className="all">
          <h2>{section.title}</h2>
          {section.pages.map((page) => <Entry key={page.id} page={page} stage={stage} />)}
        </section>
      ))}
    </>
  );
}

/** One component of `All`. Its demo is loaded and drawn once it comes near the window. */
function Entry({ page, stage }: { page: Page; stage: Stage }) {
  const article = useRef<HTMLElement>(null);
  const [content, setContent] = useState<Content | null>(null);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    let gone = false;
    const near = new IntersectionObserver(
      ([entry]) => {
        if (!entry!.isIntersecting) return;
        near.disconnect();
        const show = () => void (gone || setContent(contentOf(page.id)));
        const wait = load(page.id);
        if (wait) wait.then(show, () => {});
        else show();
      },
      { rootMargin: "700px 0px" },
    );
    near.observe(article.current!);
    return () => {
      gone = true;
      near.disconnect();
    };
  }, [page.id]);
  return (
    <article ref={article} id={page.id}>
      <h3><a href={`#/${page.id}`}>{page.title}</a></h3>
      <p>{page.about}</p>
      {content ? stage(page.photo, <content.Demo />) : <div className="stage waiting" />}
      <details onToggle={(event) => setOpen(event.currentTarget.open)}>
        <summary>Code and props</summary>
        {open && content && (
          <>
            <ul className="notes">{page.notes.map((note) => <li key={note}><Text>{note}</Text></li>)}</ul>
            <Code>{content.source}</Code>
            <Props page={page} props={content.props} />
          </>
        )}
      </details>
    </article>
  );
}

function Start() {
  const { props } = contentOf("start");
  return (
    <>
      <p className="about">One install, one wrapper. There is no stylesheet to import and nothing to set up in your bundler.</p>
      <h2>Install</h2>
      <Code label="Install">{INSTALL}</Code>
      <p>You need React 19. Without React, import from <code>liquidui</code> instead and read <a href={`${REPO}/blob/main/docs/advanced.md`}>Advanced</a>.</p>
      <h2>Wrap your app</h2>
      <Code>{START}</Code>
      <p>That is a whole app: paste it and run it. Put everything inside one <code>GlassScene</code>, the background too. Glass can only bend what is in its scene.</p>
      <h2>Good to know</h2>
      <ul className="notes">
        <li>Glass needs something behind it. It looks best over photos, color or content, and nearly disappears on plain white, as Apple's does.</li>
        <li>Set a font. Labels use your page's, and a page without one gets Times.</li>
        <li>Call <code>preloadGlassEngine()</code> as your app starts, so the first glass appears sooner.</li>
        <li>Touch screens get the iPhone's version and a mouse gets the Mac's. Set <code>platform</code> to choose.</li>
        <li>Without WebGL2 the same components show a see-through CSS background.</li>
        <li>Using a coding agent? Point it at <a href={`${REPO}/blob/main/AGENTS.md`}>AGENTS.md</a>.</li>
      </ul>
      <h2>GlassScene</h2>
      <section className="props">
        <dl>
          {props.GlassSceneProps!.map((prop) => (
            <div key={prop.name}>
              <dt><code>{prop.name}</code></dt>
              <dd>{prop.about && <p><Text>{prop.about}</Text></p>}<code>{prop.type}</code></dd>
            </div>
          ))}
        </dl>
      </section>
      <p className="next"><a href={`#/${PAGES[0]!.id}`}>Next: {PAGES[0]!.title}</a></p>
    </>
  );
}

function Android() {
  return (
    <>
      <p className="about">The same components in Kotlin, for Jetpack Compose. Not a web view: the glass is drawn by Android itself.</p>
      <h2>Install</h2>
      <p>Copy the <code>glass</code> folder from <a href={`${REPO}/tree/main/android`}>android</a> next to your app module. Then add these two lines:</p>
      <Code label="Install">{`include(":glass") // settings.gradle.kts
implementation(project(":glass")) // your app's build.gradle.kts`}</Code>
      <h2>Wrap your screen</h2>
      <Code>{ANDROID}</Code>
      <h2>Good to know</h2>
      <ul className="notes">
        <li>Android 13 and later get real glass that bends what is behind it. Android 12 gets blurred panels, and older phones plain ones.</li>
        <li>Put tab bars and title bars in <code>bars</code>. Their glass also shows the page scrolling by.</li>
        <li>Call <code>preloadGlass()</code> in <code>onCreate</code>, so the first menu opens without a pause.</li>
        <li>Set <code>backgroundMoves = true</code> when the background is a video or an endless animation.</li>
        <li>The <code>demo</code> app shows every component and has a speed test on its Look page.</li>
        <li>Using a coding agent? Point it at <a href={`${REPO}/blob/main/android/AGENTS.md`}>android/AGENTS.md</a>.</li>
      </ul>
    </>
  );
}
