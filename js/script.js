// Dark Theme/ Light Theme Toggle
let darkmode = localStorage.getItem('darkmode')
const themeSwitch = document.getElementById('theme-switch')
const themeSwitchFloating = document.getElementById('theme-switch-floating')

const enableDarkmode = () => {
    document.body.classList.add('darkmode')
    localStorage.setItem('darkmode', 'active')
}

const disableDarkmode = () => {
    document.body.classList.remove('darkmode')
    localStorage.setItem('darkmode', null)
}

if (darkmode === "active") {
    enableDarkmode()
}

// Theme Toggle Function
const toggleTheme = () => {
    const transition = () => {
        darkmode = localStorage.getItem('darkmode');

        darkmode !== 'active' ? enableDarkmode() : disableDarkmode();
    };

    if (document.startViewTransition) {
        document.startViewTransition(transition);
    } else {
        transition();
    }
};

// Attach event listeners
themeSwitch?.addEventListener('click', toggleTheme);
themeSwitchFloating?.addEventListener('click', toggleTheme);

// Project Cards
const projects = [
    {
        img: "./img/Screenshot 2026-11-29 171309.png",
        title: "LodeStar Logistics",
        description: "A concept project with fictional branding, based on a website I built for a real logistics company.",
        tech: ["HTML", "CSS", "JavaScript"],
        demo: "https://lodestar-logistics.vercel.app/index.html",
        code: "https://github.com/Oljiml-n/Lodestar-Logistics",
        status: "working"
    },
    {
        img: "./img/Screenshot 2026-12-09 001234.png",
        title: "Evenfall",
        description: "A movie streaming web app",
        tech: ["React", "Node.js" ],
        demo: "#",
        code: "#",
        status: "building"
    },
    {
        title: "Everyday Bets",
        description: "A sports betting website",
        tech: ["Javascript", "API", "Database"],
        demo: "#",
        code: "#",
        status: "building"
    },
    {
        title: "Portfolio Website",
        description: "A portfolio website for a graphics designer/ UI/UX designer",
        tech: ["React", "Tailwind CSS"],
        demo: "#",
        code: "#",
        status: "building"
    },
    {
        title: "Holy Steeze",
        description: "An e-commerce website for a clothing brand",
        tech: ["React", "Node.js", "Database"],
        demo: "#",
        code: "#",
        status: "building"
    },
    {
        img: "./img/Screenshot 2026-12-09 004341.png",
        title: "Calculator App",
        description: "A Scientific Calculator",
        tech: ["HTML", "CSS", "JS"],
        demo: "https://scientific-calculator-js-zeta.vercel.app/",
        code: "https://github.com/Oljiml-n/Calculator-App",
        status: "working"
    }
];

// Status labels
const statusLabels = {
    working: "Working",
    building: "Building"
}

const container = document.querySelector('#work .items');

container.innerHTML = projects.map(p => `
    <article class="item">
        <div class="item-content-bottom">
            <img src="${p.img}" alt="">
            <h3>${p.title}</h3>
            <p class="description">${p.description}</p>
            <div class="work-p">
                ${p.tech.map(t => `<span class="capsule-small">${t}</span>`).join("")}
            </div>
            <div class="work-item-links">
                ${p.status === "building" ? "" : `<a href="${p.demo}">Live Demo &nearr;</a>`}
                ${p.status === "building" ? "" : `<a href="${p.code}">Code &nearr;</a>`}
                <span class="status status-${p.status}">${statusLabels[p.status] ?? "Building"}</span>
            </div>
        </div>
    </article>
`).join("")

console.log("projects")



// Toggle buttons scale
const floatingNav = document.getElementById('floating-nav')
const icons = Array.from(floatingNav.querySelectorAll('.nav-item'))

floatingNav.addEventListener('click', (e) => {
    const clicked = e.target.closest('.nav-item');
    if (!clicked) return;

    const activeIndex = icons.indexOf(clicked);

    icons.forEach((icon, index) => {
        const distance = Math.abs(index - activeIndex);

      let scale = 1;
      let margin = '0px';

      if (distance === 0) {
        scale = 1.45;
        margin = '0 6px';
      } else if (distance === 1) {
        scale = 1.2;
        margin = '0 3px';
      }

      icon.style.transform = `scale(${scale})`;
      icon.style.margin = margin;
    })
})

function resetScale() {
  icons.forEach(icon => {
    icon.style.transform = '';   // removes the inline style, back to the CSS default
    icon.style.margin = '';
  });
}

// Click inside the nav: scale up
floatingNav.addEventListener('click', (e) => {
  const clicked = e.target.closest('.nav-item');
  if (!clicked) return;
  updateScale(icons.indexOf(clicked));
});

// Click anywhere else: scale back down
document.addEventListener('click', (e) => {
  if (!floatingNav.contains(e.target)) {
    resetScale();
  }
});

// Dont reload the page
const homeLink = floatingNav.querySelector('a[href="./index.html"]');

homeLink.addEventListener('click', (e) => {
  const onHomePage = location.pathname.endsWith('/') || location.pathname.endsWith('index.html');
  if (onHomePage) {
    e.preventDefault();                                  // cancel the reload
    window.scrollTo({ top: 0, behavior: 'smooth' });     // glide to the top instead
  }
});

// scrolling
const section = document.querySelector('#home')
const item = document.querySelectorAll('.item')
const about = document.querySelector('#about')
const stackCapsules = document.querySelector('#about .stack-capsules')
const observer = new IntersectionObserver((entries)=> {
    entries.forEach( entry => {
        if(entry.isIntersecting){
            entry.target.classList.add("show")
        }
    })

}, {
    threshold: 0.15
})

observer.observe(section)
observer.observe(stackCapsules)
observer.observe(about)
item.forEach(item=>observer.observe(item))

// Updating footer year
const yearEl = document.querySelector('#year')
yearEl.textContent = new Date().getFullYear()