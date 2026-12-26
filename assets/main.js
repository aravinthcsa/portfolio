const menu = document.querySelector("#menu"),
  links = document.querySelector("#links");
menu.addEventListener("click", () => {
  const open = links.classList.toggle("open");
  menu.setAttribute("aria-expanded", String(open));
});
links.addEventListener("click", (e) => {
  if (e.target.matches("a")) {
    links.classList.remove("open");
    menu.setAttribute("aria-expanded", "false");
  }
});
document.querySelector("#year").textContent = new Date().getFullYear();
document.querySelector("#copy").addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText("aravinthrajcsa@gmail.com");
    document.querySelector("#status").textContent = "Email copied.";
  } catch {
    document.querySelector("#status").textContent =
      "Email: aravinthrajcsa@gmail.com";
  }
});

const pipeline = document.querySelector(".pipeline");
const replayPipeline = pipeline.querySelector(".pipeline-replay");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
let pipelineObserver;

function playPipeline() {
  pipeline.classList.remove("is-running");
  // Flush the previous run so a replay starts all four stages together.
  void pipeline.offsetWidth;
  pipeline.classList.add("is-running");
}

function configurePipeline() {
  pipelineObserver?.disconnect();
  pipeline.classList.remove("is-running");
  replayPipeline.hidden = reducedMotion.matches;
  if (reducedMotion.matches) return;

  if ("IntersectionObserver" in window) {
    pipelineObserver = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          playPipeline();
          pipelineObserver.disconnect();
        }
      },
      { threshold: 0.5 },
    );
    pipelineObserver.observe(pipeline);
  } else {
    playPipeline();
  }
}

replayPipeline.addEventListener("click", playPipeline);
reducedMotion.addEventListener("change", configurePipeline);
configurePipeline();

function setupTerminal(terminal) {
  const screen = terminal.querySelector("pre");
  const play = terminal.querySelector("[data-play]");
  const all = terminal.querySelector("[data-all]");
  // Only display the fixed transcript. No shell or network access is involved.
  const commands = screen.textContent
    .trim()
    .split(/^\$ /m)
    .slice(1)
    .map((block) => {
      const [command, ...lines] = block.trimEnd().split("\n");
      return { command, output: lines.join("\n") };
    });
  let index = 0,
    letter = 0,
    timer,
    visible = false,
    paused = false,
    line;
  function schedule(delay = 45) {
    clearTimeout(timer);
    if (visible && !paused && !document.hidden && index < commands.length)
      timer = setTimeout(tick, delay);
  }
  function prompt() {
    const entry = document.createElement("span");
    entry.className = "cli-entry";
    entry.textContent = "$ ";
    line = document.createElement("b");
    screen.append(entry, line);
  }
  function finish() {
    prompt();
    play.textContent = "Replay";
    all.hidden = true;
  }
  function tick() {
    const { command, output } = commands[index];
    if (letter < command.length) {
      line.textContent = command.slice(0, ++letter);
      schedule(letter === command.length ? 230 : 36);
    } else {
      screen.append(output ? "\n" + output + "\n\n" : "\n");
      letter = 0;
      index++;
      if (index === commands.length) finish();
      else {
        prompt();
        schedule(output.includes("\n") ? 1900 : 1050);
      }
    }
    screen.scrollTop = screen.scrollHeight;
  }
  function showAll() {
    clearTimeout(timer);
    screen.replaceChildren();
    for (const { command, output } of commands) {
      prompt();
      line.textContent = command;
      screen.append(output ? "\n" + output + "\n\n" : "\n");
    }
    index = commands.length;
    finish();
    screen.scrollTop = 0;
  }
  function reset() {
    clearTimeout(timer);
    play.hidden = reducedMotion.matches;
    if (reducedMotion.matches) return showAll();
    paused = false;
    play.textContent = "Pause";
    all.hidden = false;
    index = letter = 0;
    screen.replaceChildren();
    prompt();
    schedule();
  }
  function toggle() {
    if (index === commands.length) return reset();
    paused = !paused;
    play.textContent = paused ? "Resume" : "Pause";
    schedule();
  }
  play.onclick = toggle;
  all.onclick = () => {
    showAll();
    screen.focus({ preventScroll: true });
  };
  screen.addEventListener("scroll", () => {
    if (
      !paused &&
      index < commands.length &&
      screen.scrollHeight - screen.clientHeight - screen.scrollTop > 6
    )
      toggle();
  });
  document.addEventListener("visibilitychange", () => schedule());
  reducedMotion.addEventListener("change", reset);
  reset();
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    schedule();
  }).observe(terminal);
}
setupTerminal(document.querySelector(".terminal"));

if ("IntersectionObserver" in window) {
  const entrances = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add("section-enter");
          entrances.unobserve(entry.target);
        }
      }
    },
    { threshold: 0.08 },
  );

  for (const element of document.querySelectorAll(
    ".section h2, .grid > article, .metrics, .bio, .timeline",
  )) {
    entrances.observe(element);
  }
}

const trafficDemo = document.querySelector(".traffic-demo");
const sendRequest = trafficDemo.querySelector("button");
const signals = trafficDemo.querySelectorAll(".traffic-signals use");
const servers = trafficDemo.querySelectorAll(".traffic-server");
const routingStatus = trafficDemo.querySelector(".traffic-status");
let requestCount = 0;
let signalAnimation;

function routeRequest() {
  const destination = requestCount % servers.length;
  requestCount++;
  signalAnimation?.cancel();
  servers.forEach((server, index) =>
    server.classList.toggle("selected", index === destination),
  );
  const name = servers[destination].querySelector("text").textContent;
  routingStatus.textContent = "Request " + requestCount + " → " + name;
  if (!reducedMotion.matches && signals[destination].animate) {
    signalAnimation = signals[destination].animate(
      [{ strokeDashoffset: "6" }, { strokeDashoffset: "-102" }],
      { duration: 1000, easing: "linear" },
    );
  }
}

sendRequest.hidden = false;
sendRequest.addEventListener("click", routeRequest);
reducedMotion.addEventListener("change", () => signalAnimation?.cancel());

if ("IntersectionObserver" in window) {
  const preview = new IntersectionObserver(
    ([entry]) => {
      if (entry.intersectionRatio >= 0.6) {
        preview.disconnect();
        if (!requestCount && !reducedMotion.matches) routeRequest();
      }
    },
    { threshold: 0.6 },
  );
  preview.observe(trafficDemo);
}

const skillFilter = document.querySelector(".skill-filter");
const skillQuery = skillFilter.querySelector("input");
const skillCount = skillFilter.querySelector(".skill-count");
const emptySkills = document.querySelector(".skill-empty");
const skillGroups = Array.from(
  document.querySelectorAll("#skill-results article"),
  (card) => ({
    card,
    category: card.querySelector("h3").textContent.toLowerCase(),
    tools: Array.from(card.querySelectorAll("li")),
  }),
);

const skillPreview = document.querySelector("#skill-preview");
const skillPicker = skillPreview.querySelector(".skill-picker");
const skillSelect = skillPicker.querySelector("select");
const previewTitle = skillPreview.querySelector("h3");
const previewUse = skillPreview.querySelector("p");
const previewSteps = skillPreview.querySelector("ol");
const toolByName = new Map(
  skillGroups.flatMap(({ tools }) =>
    tools.map((tool) => [tool.textContent, tool]),
  ),
);

function showSkillExample(name) {
  const tool = toolByName.get(name);
  previewTitle.textContent = name;
  previewUse.textContent = tool.dataset.use;
  const steps = tool.dataset.steps.split("|").map((label) => {
    const step = document.createElement("li");
    step.textContent = label;
    return step;
  });
  previewSteps.replaceChildren(...steps);
}

function updateSkillPreview(query, matches) {
  skillPreview.hidden = !query || matches.length === 0;
  if (skillPreview.hidden) {
    skillSelect.replaceChildren();
    return;
  }
  const direct = matches.filter((name) => name.toLowerCase().includes(query));
  const previous = skillSelect.value;
  const chosen =
    direct.find((name) => name.toLowerCase() === query) ||
    (direct.includes(previous) && previous) ||
    direct[0] ||
    (matches.includes(previous) && previous) ||
    matches[0];
  skillSelect.replaceChildren(...matches.map((name) => new Option(name, name)));
  skillSelect.value = chosen;
  skillPicker.hidden = matches.length === 1;
  showSkillExample(chosen);
}

skillSelect.addEventListener("change", () =>
  showSkillExample(skillSelect.value),
);

function filterSkills() {
  const query = skillQuery.value.trim().toLowerCase();
  const visibleNames = [];
  for (const { card, category, tools } of skillGroups) {
    const categoryMatches = category.includes(query);
    let matches = 0;
    for (const tool of tools) {
      tool.hidden = !(
        categoryMatches ||
        tool.textContent.toLowerCase().includes(query) ||
        tool.dataset.alias?.includes(query)
      );
      if (!tool.hidden) {
        matches++;
        visibleNames.push(tool.textContent);
      }
    }
    card.hidden = matches === 0;
  }
  updateSkillPreview(query, visibleNames);
  const count = visibleNames.length;
  skillCount.textContent =
    count + (count === 1 ? " skill" : " skills") + (query ? " found" : "");
  emptySkills.hidden = count !== 0;
}

skillFilter.hidden = false;
const skillResults = document.querySelector("#skill-results");
let filterAnimation;
skillQuery.addEventListener("input", () => {
  filterSkills();
  filterAnimation?.cancel();
  if (emptySkills.hidden && !reducedMotion.matches && skillResults.animate) {
    filterAnimation = skillResults.animate(
      [
        { transform: "translateY(4px)", opacity: 0.8 },
        { transform: "translateY(0)", opacity: 1 },
      ],
      { duration: 180, easing: "ease-out" },
    );
  }
});
reducedMotion.addEventListener("change", () => filterAnimation?.cancel());
filterSkills();

if ("IntersectionObserver" in window) {
  const diagramObserver = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      entry.target.classList.toggle("diagram-visible", entry.isIntersecting);
    }
  });
  for (const { card } of skillGroups) {
    diagramObserver.observe(card.querySelector(".skill-heading"));
  }
}
const root = document.documentElement;
const theme = document.querySelector("#theme");
function setTheme(light) {
  root.classList.toggle("light", light);
  theme.setAttribute(
    "aria-label",
    "Switch to " + (light ? "dark" : "light") + " mode",
  );
}
try {
  setTheme(localStorage.getItem("theme") === "light");
} catch {
  setTheme(false);
}
theme.onclick = () => {
  setTheme(!root.classList.contains("light"));
  try {
    localStorage.setItem(
      "theme",
      root.classList.contains("light") ? "light" : "dark",
    );
  } catch {}
};
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && links.classList.contains("open")) {
    menu.click();
    menu.focus();
  }
});
document.addEventListener("click", (event) => {
  if (links.classList.contains("open") && !menu.contains(event.target))
    menu.click();
});
const navItems = Array.from(links.children);
const sections = navItems.map((item) => document.querySelector(item.hash));
const art = document.querySelector(".art");
function updatePage() {
  let current = sections.findLastIndex(
    (section) => section.getBoundingClientRect().top < innerHeight * 0.38,
  );
  if (scrollY + innerHeight >= root.scrollHeight - 4)
    current = sections.length - 1;
  navItems.forEach((item, i) => {
    if (i === current) item.setAttribute("aria-current", "location");
    else item.removeAttribute("aria-current");
  });
  if (scrollY < 1000)
    art.style.setProperty("--shift", Math.round(scrollY * 0.065) + "px");
}
addEventListener("scroll", updatePage, { passive: true });
updatePage();
document.querySelectorAll("[data-skill]").forEach(
  (link) =>
    (link.onclick = () => {
      skillQuery.value = link.dataset.skill;
      filterSkills();
    }),
);
document.querySelectorAll(".skill-tools li").forEach((item) => {
  const button = document.createElement("button");
  button.textContent = item.textContent;
  item.replaceChildren(button);
  button.onclick = () => {
    skillQuery.value = item.textContent;
    filterSkills();
    skillQuery.focus({ preventScroll: true });
    skillQuery.scrollIntoView({ block: "center" });
  };
});
const hero = document.querySelector("#home");
for (let i = 0; i < 52; i++) {
  const dot = document.createElement("i");
  dot.className = "particle";
  dot.style.cssText =
    "left:" +
    Math.random() * 99 +
    "%;top:" +
    Math.random() * 95 +
    "%;animation-delay:-" +
    Math.random() * 8 +
    "s";
  hero.append(dot);
}
const demoObserver = new IntersectionObserver(
  (entries) =>
    entries.forEach((entry) => {
      entry.target.classList.toggle("playing", entry.isIntersecting);
    }),
  { threshold: 0.25 },
);
document.querySelectorAll(".tech").forEach((card, i) => {
  demoObserver.observe(card);
  card.style.setProperty("--delay", (i % 4) * 80 + "ms");
  card.addEventListener("click", (event) => {
    if (!event.target.closest("button")) card.querySelector("button").click();
  });
});
for (const card of document.querySelectorAll(
  ".tech,.scene,.projects article",
)) {
  card.onpointermove = (event) => {
    if (reducedMotion.matches || event.pointerType !== "mouse") return;
    const box = card.getBoundingClientRect();
    const x = (event.clientX - box.left) / box.width,
      y = (event.clientY - box.top) / box.height;
    card.style.setProperty("--x", 100 * x + "%");
    card.style.setProperty("--y", 100 * y + "%");
    card.style.setProperty("--rx", (0.5 - y) * 4 + "deg");
    card.style.setProperty("--ry", (x - 0.5) * 4 + "deg");
  };
  card.onpointerleave = () => {
    card.style.removeProperty("--rx");
    card.style.removeProperty("--ry");
  };
}
