const menu=document.querySelector('#menu'),links=document.querySelector('#links');menu.addEventListener('click',()=>{const open=links.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));});links.addEventListener('click',e=>{if(e.target.matches('a')){links.classList.remove('open');menu.setAttribute('aria-expanded','false');}});document.querySelector('#year').textContent=new Date().getFullYear();document.querySelector('#copy').addEventListener('click',async()=>{try{await navigator.clipboard.writeText('aravinthrajcsa@gmail.com');document.querySelector('#status').textContent='Email copied.';}catch{document.querySelector('#status').textContent='Email: aravinthrajcsa@gmail.com';}});

const pipeline = document.querySelector('.pipeline');
const replayPipeline = pipeline.querySelector('.pipeline-replay');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
let pipelineObserver;

function playPipeline() {
  pipeline.classList.remove('is-running');
  // Flush the previous run so a replay starts all four stages together.
  void pipeline.offsetWidth;
  pipeline.classList.add('is-running');
}

function configurePipeline() {
  pipelineObserver?.disconnect();
  pipeline.classList.remove('is-running');
  replayPipeline.hidden = reducedMotion.matches;
  if (reducedMotion.matches) return;

  if ('IntersectionObserver' in window) {
    pipelineObserver = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        playPipeline();
        pipelineObserver.disconnect();
      }
    }, { threshold: 0.5 });
    pipelineObserver.observe(pipeline);
  } else {
    playPipeline();
  }
}

replayPipeline.addEventListener('click', playPipeline);
reducedMotion.addEventListener('change', configurePipeline);
configurePipeline();

const terminal = document.querySelector('.terminal');
if ('IntersectionObserver' in window && !reducedMotion.matches) {
  terminal.classList.add('cli-ready');
  const terminalObserver = new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting) {
      terminal.classList.add('cli-playing');
      terminalObserver.disconnect();
    }
  }, { threshold: 0.15 });
  terminalObserver.observe(terminal);
  reducedMotion.addEventListener('change', () => {
    terminal.classList.remove('cli-ready', 'cli-playing');
    terminalObserver.disconnect();
  }, { once: true });
}

if ('IntersectionObserver' in window) {
  const entrances = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.add('section-enter');
        entrances.unobserve(entry.target);
      }
    }
  }, { threshold: 0.08 });

  for (const element of document.querySelectorAll('.section h2, .grid > article')) {
    entrances.observe(element);
  }
}

const trafficDemo = document.querySelector('.traffic-demo');
const sendRequest = trafficDemo.querySelector('button');
const signals = trafficDemo.querySelectorAll('.traffic-signals use');
const servers = trafficDemo.querySelectorAll('.traffic-server');
const routingStatus = trafficDemo.querySelector('.traffic-status');
let requestCount = 0;
let signalAnimation;

function routeRequest() {
  const destination = requestCount % servers.length;
  requestCount++;
  signalAnimation?.cancel();
  servers.forEach((server, index) => server.classList.toggle('selected', index === destination));
  const name = servers[destination].querySelector('text').textContent;
  routingStatus.textContent = 'Request ' + requestCount + ' → ' + name;
  if (!reducedMotion.matches && signals[destination].animate) {
    signalAnimation = signals[destination].animate(
      [{ strokeDashoffset: '6' }, { strokeDashoffset: '-102' }],
      { duration: 1000, easing: 'linear' }
    );
  }
}

sendRequest.hidden = false;
sendRequest.addEventListener('click', routeRequest);
reducedMotion.addEventListener('change', () => signalAnimation?.cancel());

if ('IntersectionObserver' in window) {
  const preview = new IntersectionObserver(([entry]) => {
    if (entry.intersectionRatio >= 0.6) {
      preview.disconnect();
      if (!requestCount && !reducedMotion.matches) routeRequest();
    }
  }, { threshold: 0.6 });
  preview.observe(trafficDemo);
}

const skillFilter = document.querySelector('.skill-filter');
const skillQuery = skillFilter.querySelector('input');
const skillCount = skillFilter.querySelector('.skill-count');
const emptySkills = document.querySelector('.skill-empty');
const skillGroups = Array.from(document.querySelectorAll('#skill-results article'), card => ({
  card,
  category: card.querySelector('h3').textContent.toLowerCase(),
  tools: Array.from(card.querySelectorAll('li'))
}));

const skillPreview = document.querySelector('#skill-preview');
const skillPicker = skillPreview.querySelector('.skill-picker');
const skillSelect = skillPicker.querySelector('select');
const previewTitle = skillPreview.querySelector('h3');
const previewUse = skillPreview.querySelector('p');
const previewSteps = skillPreview.querySelector('ol');
const toolByName = new Map(skillGroups.flatMap(({ tools }) => tools.map(tool => [tool.textContent, tool])));

function showSkillExample(name) {
  const tool = toolByName.get(name);
  previewTitle.textContent = name;
  previewUse.textContent = tool.dataset.use;
  const steps = tool.dataset.steps.split('|').map(label => {
    const step = document.createElement('li');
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
  const direct = matches.filter(name => name.toLowerCase().includes(query));
  const previous = skillSelect.value;
  const chosen = direct.find(name => name.toLowerCase() === query)
    || (direct.includes(previous) && previous) || direct[0]
    || (matches.includes(previous) && previous) || matches[0];
  skillSelect.replaceChildren(...matches.map(name => new Option(name, name)));
  skillSelect.value = chosen;
  skillPicker.hidden = matches.length === 1;
  showSkillExample(chosen);
}

skillSelect.addEventListener('change', () => showSkillExample(skillSelect.value));

function filterSkills() {
  const query = skillQuery.value.trim().toLowerCase();
  const visibleNames = [];
  for (const { card, category, tools } of skillGroups) {
    const categoryMatches = category.includes(query);
    let matches = 0;
    for (const tool of tools) {
      tool.hidden = !(categoryMatches || tool.textContent.toLowerCase().includes(query));
      if (!tool.hidden) {
        matches++;
        visibleNames.push(tool.textContent);
      }
    }
    card.hidden = matches === 0;

  }
  updateSkillPreview(query, visibleNames);
  const count = visibleNames.length;
  skillCount.textContent = count + (count === 1 ? ' skill' : ' skills') + (query ? ' found' : '');
  emptySkills.hidden = count !== 0;
}

skillFilter.hidden = false;
const skillResults = document.querySelector('#skill-results');
let filterAnimation;
skillQuery.addEventListener('input', () => {
  filterSkills();
  filterAnimation?.cancel();
  if (emptySkills.hidden && !reducedMotion.matches && skillResults.animate) {
    filterAnimation = skillResults.animate(
      [{ transform: 'translateY(4px)', opacity: 0.8 }, { transform: 'translateY(0)', opacity: 1 }],
      { duration: 180, easing: 'ease-out' }
    );
  }
});
reducedMotion.addEventListener('change', () => filterAnimation?.cancel());
filterSkills();

if ('IntersectionObserver' in window) {
  const diagramObserver = new IntersectionObserver(entries => {
    for (const entry of entries) {
      entry.target.classList.toggle('diagram-visible', entry.isIntersecting);
    }
  });
  for (const { card } of skillGroups) {
    diagramObserver.observe(card.querySelector('.skill-heading'));
  }
}
