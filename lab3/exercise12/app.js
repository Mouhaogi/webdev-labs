const button = document.querySelector("#load");
const message = document.querySelector("#status");
const courseList = document.querySelector("#courses");
const newsList = document.querySelector("#announcements");

function getCourses() {
  return new Promise((resolve) => {
    setTimeout(() => resolve([
      { code: "CS210", title: "Web Development" },
      { code: "CS220", title: "Mobile Development" }
    ]), 1500);
  });
}

function getAnnouncements(fail) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (fail) reject(new Error("Announcements unavailable"));
      else resolve([{ title: "Exam registration opens Monday" }]);
    }, 750);
  });
}

function renderList(list, labels) {
  list.replaceChildren();
  for (const label of labels) {
    const item = document.createElement("li");
    item.textContent = label;
    list.append(item);
  }
}

button.addEventListener("click", async () => {
  button.disabled = true;
  message.textContent = "Loading dashboard...";
  courseList.replaceChildren();
  newsList.replaceChildren();
  try {
    const fail = document.querySelector("#fail").checked;
    const [courses, news] = await Promise.all([getCourses(), getAnnouncements(fail)]);
    renderList(courseList, courses.map((course) => course.code + " — " + course.title));
    renderList(newsList, news.map((item) => item.title));
    message.textContent = "Dashboard loaded.";
  } catch (error) {
    message.textContent = "Could not load the dashboard.";
  } finally {
    button.disabled = false;
  }
});
