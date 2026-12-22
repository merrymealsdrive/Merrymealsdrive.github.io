/* hi this was made by Jake if u see this then ur cool */
const endDate = new Date("2026-12-18T23:59:59").getTime();
function updateCountdown() {
  const now = Date.now();
  const diff = endDate - now;
  if (diff < 0) {
    document.getElementById(
      "countdown"
    ).innerHTML = `<div class="cd-box"><span>DONATIONS CLOSED</span></div>`;
    return;
  }
  let days = Math.floor(diff / (1000 * 60 * 60 * 24));
  let hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  let minutes = Math.floor((diff / (1000 * 60)) % 60);
  let seconds = Math.floor((diff / 1000) % 60);

  document.getElementById("countdown").innerHTML = `
    <div class="cd-box"><span>${days}</span><label>Days</label></div>
    <div class="cd-box"><span>${hours}</span><label>Hours</label></div>
    <div class="cd-box"><span>${minutes}</span><label>Minutes</label></div>
    <div class="cd-box"><span>${seconds}</span><label>Seconds</label></div>`;
}
setInterval(updateCountdown, 1000);
updateCountdown();

// this will be fun get ready for code magic
const schools = [
  {
    name: "Redwood High School",
    color: "#d32f2f",
    amount: 0,
    cans: 0,
    logo: "https://image.maxpreps.io/school-mascot/1/2/6/12616b84-157c-48d3-b353-434576d9df8d.gif?version=636093507600000000&width=256&height=256&auto=webp&format=pjpg",
  },
  {
    name: "Tam High School",
    color: "#1565c0",
    amount: 0,
    cans: 0,
    logo: "https://th.bing.com/th/id/OIP.VIQM1HgTUuP3fZVgMsd8HwHaFj?w=206&h=180&c=7&r=0&o=7&dpr=1.5&pid=1.7&rm=3",
  },
  {
    name: "Archie High School",
    color: "#086f50",
    amount: 0,
    cans: 0,
    logo: "https://assets.scorebooklive.com/uploads/production/school/13444/image/F5F3AD35-C3F4-4898-A1E1-555ACB76061C.png",
  },
];

const schoolUrls = {
  "Redwood High School":
    "https://funddrives.sfmfoodbank.org/general/redwood-merry-meals",
  "Tam High School":
    "https://funddrives.sfmfoodbank.org/general/scouting-for-food-2023---golden-gate-district",
  "Archie High School":
    "https://funddrives.sfmfoodbank.org/general/15th-annual-holiday-sf-turkey-drive-at-st-emydius"
};

const corsurl = "https://merrymeals.piguyraspberry.workers.dev";
const leaderboard = document.getElementById("leaderboard");
const mainContent = document.body;
const loadingSpinner = document.getElementById("loading-spinnerthing");

/*async function fetchAndParseAmount(ourl) {
  const urlWithParams = `${corsurl}?url=${encodeURIComponent(ourl)}`;

  try {
    const proxyResponse = await fetch(urlWithParams);
    const data = await proxyResponse.json();

    if (data.error) {
      console.error(`Worker Error for ${ourl}:`, data.error);
      return 0;
    }

    return data.amount || 0;
  } catch (error) {
    console.error(`Failed to connect to Worker:`, error);
    return 0;
  }
}*/

//v2 logic
/*async function fetchAndParseAmount(ourl) {
  try {
    const response = await fetch(ourl, {
      credentials: "include",
      cache: "no-store",
    });

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }

    const html = await response.text();
    const match = html.match(/para\.raised\s*=\s*([\d.]+)/);

    if (match) {
      return Number(match[1]);
    }

    console.error(`Could not find donation amount for ${ourl}`);
    return 0;
  } catch (error) {
    console.error(`Failed to fetch donation amount:`, error);
    return 0;
  }
}*/
//v3 times the charm
const serverEndpoint = "https://mmhome.tailfef6e7.ts.net/";

/*async function fetchAndParseAmount() {
  try {
    const response = await fetch(serverEndpoint, {
      cache: "no-store",
    });

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }

    const data = await response.json();
    
    if (data && data.amounts) {
      schools.forEach((school) => {
        if (data.amounts[school.name] !== undefined) {
          school.amount = data.amounts[school.name];
        }
      });
    }
  } catch (error) {
    console.error(`Failed to fetch amounts from server:`, error);
  }
}*/

async function fetchAndParseAmount() {
  //for final amts
  //const schoolsParse = JSON.parse(schools); WHAT IS THIS IM GENUINELY IDIODIC...
  schools.find(item => item.name === "Redwood High School").amount = 3407.2;
  schools.find(item => item.name === "Tam High School").amount = 1249.4;
  schools.find(item => item.name === "Archie High School").amount = 789.6;
}

const cansDataEndpoint =
  "https://gist.githubusercontent.com/merrymealsdrive/41dc984069947d716557c93a8664187e/raw/cansData.json";

async function fetchCansData() {
  try {
    const response = await fetch(cansDataEndpoint);
    if (!response.ok) {
      throw new Error(`Failed to fetch Cans Data (Status: ${response.status})`);
    }
    const data = await response.json();
    return data;
  } catch (error) {
    console.error(`Failed to fetch Cans Data:`, error);
    return [];
  }
}

// phew
function renderLeaderboard() {
  leaderboard.innerHTML = "";

  // makin sure all money values always display 2 decimal places
  const money = (value) =>
    Number(value || 0).toLocaleString("en-US", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });

  const totalAmounts = schools.map((s) => s.amount + s.cans);
  const max = Math.max(...totalAmounts);

  const isWinningAvailable = max > 0;

  schools.forEach((s) => {
    const totalDonation = s.amount + s.cans;

    const bar = document.createElement("div");
    bar.className = "school-bar";
    if (totalDonation === max && isWinningAvailable) {
      bar.classList.add("school-bar--winner");
    }
    const name = document.createElement("div");
    name.className = "school-name";
    name.textContent = s.name;

    const outer = document.createElement("div");
    outer.className = "bar-outer";

    const fill = document.createElement("div");
    fill.className = "bar-fill";
    fill.dataset.color = s.color;
    fill.dataset.onlineAmount = s.amount;
    fill.dataset.offlineAmount = s.cans;

    const logo = document.createElement("div");
    logo.className = "bar-logo";
    if (!s.logo.includes("REPLACE"))
      logo.style.backgroundImage = `url(${s.logo})`;

    const amount = document.createElement("div");
    amount.className = "school-amount";
    amount.innerHTML = `
        Total: $${money(totalDonation)}
        <br>
        <span style="font-size: 0.7em; font-weight: 400; opacity: 0.8;">
          Cans: $${money(s.cans)} | Online: $${money(s.amount)}
        </span>
    `;

    if (totalDonation === 0) {
      const zeroText = document.createElement("div");
      zeroText.className = "zero-amount-text";
      zeroText.textContent = "No donations yet :(";
      zeroText.style.cssText = `
        position: absolute;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        color: rgba(255, 255, 255, 0.4);
        font-size: 1.1rem;
        font-weight: 300;
        pointer-events: none;
        z-index: 2;
      `;
      outer.appendChild(zeroText);
    }

    const canFill = document.createElement("div");
    canFill.className = "bar-can-fill";
    fill.appendChild(canFill);

    fill.appendChild(logo);
    outer.appendChild(fill);

    bar.appendChild(name);
    bar.appendChild(outer);
    bar.appendChild(amount);

    leaderboard.appendChild(bar);

    if (totalDonation === max && isWinningAvailable) {
      const winningTag = document.createElement("div");
      winningTag.className = "winning-tag";
      winningTag.textContent = "WINNING!";
      winningTag.dataset.school = s.name.split(" ")[0].toLowerCase();
    }

    const totalPercentage = (max > 0 ? (totalDonation / max) * 100 : 0) + "%";
    const canPercentage =
      (totalDonation > 0 ? (s.cans / totalDonation) * 100 : 0) + "%";

    if (window.innerWidth <= 800) {
      fill.style.height = totalPercentage;
      fill.style.width = "100%";
      canFill.style.height = canPercentage;
      canFill.style.width = "100%";
    } else {
      fill.style.width = totalPercentage;
      fill.style.height = "100%";
      canFill.style.width = canPercentage;
      canFill.style.height = "100%";
    }
  });
}

// data fetching (many tutorials were used)
/*async function fetchAmountsAndRender() {
  if (loadingSpinner) {
    loadingSpinner.classList.add("active");
  }

  const cansData = await fetchCansData();
  const cansMap = new Map(cansData.map((item) => [item.name, item.cans]));

  const fetchPromises = schools.map(async (school) => {
    const url = schoolUrls[school.name];
    if (url) {
      school.amount = await fetchAndParseAmount(url);
      school.cans = cansMap.get(school.name) || 0;
    }
  });
  await Promise.all(fetchPromises);
  renderLeaderboard();

  requestAnimationFrame(() => {
    if (loadingSpinner) {
      loadingSpinner.classList.remove("active");
    }

    mainContent.classList.remove("is-loading");
  });
}
window.addEventListener("resize", renderLeaderboard);
fetchAmountsAndRender();*/
//v3 times the charm
async function fetchAmountsAndRender() {
  if (loadingSpinner) {
    loadingSpinner.classList.add("active");
  }

  const cansData = await fetchCansData();
  const cansMap = new Map(cansData.map((item) => [item.name, item.cans]));

  // Fetch online amounts from your server endpoint
  await fetchAndParseAmount();

  // Assign cans data to each school
  schools.forEach((school) => {
    school.cans = cansMap.get(school.name) || 0;
  });

  renderLeaderboard();

  requestAnimationFrame(() => {
    if (loadingSpinner) {
      loadingSpinner.classList.remove("active");
    }

    mainContent.classList.remove("is-loading");
  });
}

window.addEventListener("resize", renderLeaderboard);
fetchAmountsAndRender();

// snoow
function createSnowfall() {
  const container = document.getElementById("snow-container");
  const flakeCount = 150;
  for (let i = 0; i < flakeCount; i++) {
    const flake = document.createElement("div");
    flake.className = "flake";
    flake.style.left = Math.random() * 100 + "vw";
    flake.style.animationDuration = Math.random() * 3 + 2 + "s";
    flake.style.animationDelay = Math.random() * 5 + "s";
    flake.style.opacity = Math.random() * 0.5 + 0.2;
    flake.style.width = Math.random() * 3 + 1 + "px";
    flake.style.height = flake.style.width;
    container.appendChild(flake);
  }
}
createSnowfall();
