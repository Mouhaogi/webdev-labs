const search = document.querySelector("#term");
const level = document.querySelector("#level");
const list = document.querySelector("#courses");
const message = document.querySelector("#status");
const retry = document.querySelector("#retry");
let courses = [];

function renderCourses(matches) {
  list.replaceChildren();
  for (const course of matches) {
    const item = document.createElement("li");
    const title = document.createElement("strong");
    const detail = document.createElement("small");
    title.textContent = course.code + " — " + course.title;
    detail.textContent = course.level;
    item.append(title, detail);
    list.append(item);
  }
  message.textContent = matches.length ? "Courses found: " + matches.length : "No courses found.";
}

function filterCourses() {
  const query = search.value.trim().toLowerCase();
  const matches = courses.filter((course) => {
    const text = (course.code + " " + course.title).toLowerCase();
    const rightLevel = level.value === "All levels" || course.level === level.value;
    return text.includes(query) && rightLevel;
  });
  renderCourses(matches);
}

async function loadCourses() {
  retry.hidden = true;
  search.disabled = true;
  level.disabled = true;
  message.textContent = "Loading courses...";
  list.replaceChildren();
  try {
    const response = await fetch("courses.json");
    if (!response.ok) throw new Error("HTTP " + response.status);
    courses = await response.json();
    filterCourses();
    search.disabled = false;
    level.disabled = false;
  } catch (error) {
    message.textContent = location.protocol === "file:"
      ? "Open this page with Live Server to load the course file."
      : "Could not load courses.";
    retry.hidden = false;
  }
}

document.querySelector("#filters").addEventListener("submit", (event) => event.preventDefault());
search.addEventListener("input", filterCourses);
level.addEventListener("change", filterCourses);
retry.addEventListener("click", loadCourses);
loadCourses();
