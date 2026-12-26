(() => {
  // Each example is illustrative. Project status is independent of simulation progress.
  const lab = document.querySelector("#lab");
  const technologies = {
    eks: [
      "AWS EKS",
      "AWS manages the Kubernetes control plane. Worker nodes run application pods.",
      ["AWS cloud", "Nodes", "Pods running"],
    ],
    kops: [
      "kOps",
      "A cluster specification defines the control plane and worker groups to provision.",
      ["Cluster spec", "Control plane", "Workers"],
    ],
    helm: [
      "Helm",
      "Helm combines a chart with release values and installs the application on Kubernetes.",
      ["Chart", "Install", "App deployed"],
    ],
    argocd: [
      "Argo CD",
      "Argo CD compares manifests in GitHub with the cluster and syncs Kubernetes resources.",
      ["GitHub", "Sync", "Kubernetes"],
    ],
    updater: [
      "Argo CD Image Updater",
      "The updater detects an eligible image and writes the new tag back to Git.",
      ["Image v1", "Detect v2", "Git commit"],
    ],
    githubactions: [
      "GitHub Actions",
      "A workflow builds and tests each change before publishing a container image.",
      ["Build", "Test", "Publish"],
    ],
    nexus: [
      "Sonatype Nexus",
      "Learning how to push versioned artifacts to a repository and retrieve them for deployment.",
      ["Upload", "Store", "Download"],
      1,
    ],
    sonarqube: [
      "SonarQube",
      "Planned check for source quality. A failed quality gate would block the image build.",
      ["Source", "Scan", "Gate passed"],
      2,
    ],
  };
  const statuses = [
    "Hands-on project",
    "Learning / integration",
    "Planned integration",
  ];
  function badge(key) {
    const level = technologies[key]?.[3] || 0;
    return (
      '<span class="badge level' + level + '">' + statuses[level] + "</span>"
    );
  }
  function logo(key) {
    return (
      '<img class="logo ' +
      key +
      '" alt="" src="assets/icons/' +
      key +
      (key === "updater" ? ".png" : ".svg") +
      '">'
    );
  }
  function drawing(path) {
    return (
      '<svg viewBox="0 0 42 32" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="' +
      path +
      '"/></svg>'
    );
  }
  const box = drawing(
    "M7 9 21 2l14 7v14l-14 7-14-7ZM7 9l14 7 14-7M21 16v14M14 6l14 7v5",
  );
  const check = drawing(
    "M35 16a14 14 0 1 1-28 0 14 14 0 1 1 28 0M14 16l5 5 9-10",
  );
  const servers = drawing(
    "M3 4h15v24H3zM24 4h15v24H24zM7 10h7m-7 5h7m14-5h7m-7 5h7M8 23h1m20 0h1",
  );
  const code = drawing("M13 8 5 16l8 8M29 8l8 8-8 8M25 4l-8 24");
  const symbols = {
    eks: [
      drawing("M10 26a8 8 0 0 1 0-16 11 11 0 0 1 21 3 7 7 0 1 1 1 13Z"),
      servers,
      "<em></em><em></em><em></em>",
    ],
    kops: [
      code,
      drawing("M15 3h12v10H15zM21 13v6M8 24v-5h26v5M4 24h8v6H4zM30 24h8v6h-8z"),
      servers,
    ],
    helm: [logo("helm"), drawing("M21 2v19m-7-7 7 7 7-7M7 20v8h28v-8"), box],
    argocd: [
      logo("github"),
      drawing(
        "M7 14a14 14 0 0 1 26-5l2 4m-9-3 9 3 2-9M35 18a14 14 0 0 1-26 5l-2-4m9 3-9-3-2 9",
      ),
      logo("kubernetes"),
    ],
    updater: ["v1", "v2", logo("git")],
    githubactions: [code, check, box],
    nexus: [
      drawing("M21 28V4m-9 9 9-9 9 9"),
      logo("nexus"),
      drawing("M21 4v24m-9-9 9 9 9-9"),
    ],
    sonarqube: [
      code,
      drawing("M8 3h26v26H8zM14 9h12m-12 5h16m-16 5h10m-10 5h13"),
      check,
    ],
  };
  const list = document.createElement("article");
  list.innerHTML =
    '<div class="skill-heading"><h3>Delivery &amp; quality</h3></div><ul class="skill-tools"></ul>';
  document.querySelector("#skill-results").append(list);
  for (const [key, [name, description, steps, level = 0]] of Object.entries(
    technologies,
  )) {
    const card = document.createElement("article");
    card.className = "tech " + key;
    card.innerHTML =
      badge(key) +
      "<h3>" +
      logo(key) +
      name +
      "</h3><p>" +
      description +
      '</p><button aria-label="Replay ' +
      name +
      ' example" class="example">' +
      steps
        .map(
          (step, i) =>
            '<span style="--i:' +
            i +
            '"><b aria-hidden="true">' +
            symbols[key][i] +
            "</b>" +
            step +
            "</span>",
        )
        .join("") +
      "</button>";
    card.querySelector("button").onclick = () => {
      card.classList.remove("playing");
      void card.offsetWidth;
      card.classList.add("playing");
    };
    lab.append(card);
    const existing = Array.from(
      document.querySelectorAll(".skill-tools li"),
    ).find((el) => el.textContent.trim() === name);
    const item = existing || document.createElement("li");
    item.textContent = name;
    item.dataset.use = statuses[level] + " · " + description;
    item.dataset.steps = steps.join("|");
    item.className = "level" + level;
    if (key === "eks") item.dataset.alias = "amazon eks";
    if (!existing) list.querySelector("ul").append(item);
  }
  const stages = [
    ["github", "GitHub", "A push to the repository triggers the workflow."],
    [
      "githubactions",
      "GitHub Actions",
      "The runner checks out the change, builds the app and runs tests.",
    ],
    [
      "sonarqube",
      "SonarQube",
      "The proposed quality gate checks the source before packaging.",
    ],
    [
      "docker",
      "Docker Build",
      "Build a container image and tag it with the commit ID.",
    ],
    [
      "nexus",
      "Nexus / GHCR",
      "Publish the image to a registry. Sonatype Nexus is the integration in progress. GHCR is an alternative in this design.",
    ],
    [
      "updater",
      "Argo CD Image Updater",
      "Detect the new image tag and prepare a Git write-back.",
    ],
    [
      "helm",
      "Git / Helm values",
      "Commit the new image tag in the Helm values file.",
    ],
    [
      "argocd",
      "Argo CD",
      "Render the updated chart and sync the cluster to Git.",
    ],
    [
      "eks",
      "AWS EKS / kOps",
      "Roll out the new pods on EKS or a Kubernetes cluster provisioned with kOps.",
    ],
  ];
  // Small illustrations share the same stage clock as the progress bar.
  const stageMs = 2100;
  const activity = {
    github:
      '<path d="M6 26H65M16 26Q28 26 28 12H55"/><circle cx="16" cy="26" r="4"/><circle cx="56" cy="12" r="4"/><path class="trace" pathLength="1" d="M16 26Q28 26 28 12H56"/>',
    githubactions:
      '<path d="M8 19H64"/>' +
      [12, 36, 60]
        .map(
          (x) =>
            '<circle cx="' +
            x +
            '" cy="19" r="9"/><path class="appear" d="M' +
            (x - 4) +
            ' 19l3 3 5-6"/>',
        )
        .join(""),
    sonarqube:
      '<path d="M15 5h42v28H15zM21 12h19m-19 7h28m-28 7h14"/><path class="scanner" d="M10 6H62"/>',
    docker: [0, 1, 2]
      .map(
        (i) =>
          '<path class="appear" d="M14 ' +
          (27 - i * 10) +
          'l22-7 22 7-22 7Z"/>',
      )
      .join(""),
    nexus:
      '<path d="M39 8h26v24H39zM39 20h26M46 14h4m-4 12h4"/><g class="packet"><rect x="5" y="13" width="12" height="12" rx="2"/><path d="M9 19h4"/></g>',
    updater:
      '<text x="3" y="24">v1</text><path class="trace" pathLength="1" d="M24 19H45l-6-6m6 6-6 6"/><text class="appear" x="49" y="24">v2</text>',
    helm: '<path d="M18 3h26l9 9v23H18zM43 4v9h9M25 12h9"/><path class="trace" pathLength="1" d="M25 19h20m-20 7h14"/>',
    argocd:
      '<g class="sync"><path d="M22 16a14 14 0 0 1 26-4l2 4-9-2m9 2 2-9M50 22a14 14 0 0 1-26 4l-2-4 9 2m-9-2-2 9"/></g>',
    eks: [12, 36, 60]
      .map(
        (x) =>
          '<g class="appear"><path d="M' +
          x +
          ' 8l9 5v12l-9 5-9-5V13z"/><circle cx="' +
          x +
          '" cy="19" r="2"/></g>',
      )
      .join(""),
  };
  const nodes = document.querySelector("#nodes");
  const run = document.querySelector("#run");
  const progress = document.querySelector("progress");
  const output = document.querySelector("#progress");
  const inspect = document.querySelector("#inspect");
  nodes.style.setProperty("--stage-duration", stageMs + "ms");
  let remaining = stageMs,
    deadline = 0;
  let started = false;
  let step = 0,
    timer = null;
  const buttons = stages.map(([key, name], i) => {
    const button = document.createElement("button");
    button.innerHTML =
      '<span class="ordinal">0' +
      (i + 1) +
      "</span>" +
      logo(key) +
      (i === 6 ? logo("git") : i === 8 ? logo("kops") : "") +
      "<strong>" +
      name +
      "</strong>" +
      '<svg class="activity" aria-hidden="true" viewBox="0 0 72 38">' +
      activity[key] +
      "</svg>" +
      (i === 4
        ? badge(key).replace("Learning", "Nexus · Learning")
        : badge(key)) +
      '<i aria-hidden="true"></i>';
    button.onclick = () => {
      pause();
      select(i);
    };
    const description = document.createElement("span");
    description.className = "mobile-description";
    description.textContent = stages[i][2];
    button.append(description);
    nodes.append(button);
    return button;
  });
  function select(i) {
    buttons.forEach((button, index) =>
      button.setAttribute("aria-pressed", String(i === index)),
    );
    inspect.replaceChildren();
    const heading = document.createElement("strong");
    heading.textContent = stages[i][1] + " · ";
    inspect.append(heading, stages[i][2]);
  }
  function render() {
    progress.value = step;
    nodes.classList.toggle("paused", !timer);
    buttons.forEach((button, i) => {
      button.classList.toggle("done", i < step);
      button.classList.toggle("running", i === step && started);
    });
    const complete = step === buttons.length;
    run.textContent = timer
      ? "Pause"
      : complete
        ? "Start again"
        : started
          ? "Resume"
          : "Start";
    output.textContent = complete
      ? "9/9 · Pods running"
      : (timer ? "Running" : started ? "Paused" : "Ready") +
        " · " +
        step +
        "/9";
  }
  function pause() {
    if (timer) remaining = Math.max(0, deadline - performance.now());
    clearTimeout(timer);
    timer = null;
    render();
  }
  function start() {
    if (step === buttons.length) step = 0;
    started = true;
    select(step);
    deadline = performance.now() + remaining;
    timer = setTimeout(() => {
      timer = null;
      remaining = stageMs;
      step++;
      if (step === buttons.length) render();
      else start();
    }, remaining);
    render();
  }
  run.onclick = () => (timer ? pause() : start());
  document.querySelector("#restart").onclick = () => {
    pause();
    // Replay also restarts the drawing if the first card is still active.
    buttons[0].classList.remove("running");
    void buttons[0].offsetWidth;
    remaining = stageMs;
    step = 0;
    start();
  };
  select(0);
  render();
})();
