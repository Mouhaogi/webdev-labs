function after(milliseconds, message) {
  return new Promise((resolve) => setTimeout(() => resolve(message), milliseconds));
}

function getCourses() { return after(2000, "Courses loaded"); }
function getNews() { return after(1000, "News loaded"); }
function getEvents() { return after(1500, "Events loaded"); }

async function loadSequentially() {
  console.time("sequential");
  const start = performance.now();
  const courses = await getCourses();
  const news = await getNews();
  const events = await getEvents();
  log(courses);
  log(news);
  log(events);
  console.timeEnd("sequential");
  log("Time: " + ((performance.now() - start) / 1000).toFixed(2) + " seconds");
}

async function loadInParallel() {
  console.time("parallel");
  const start = performance.now();
  const [courses, news, events] = await Promise.all([getCourses(), getNews(), getEvents()]);
  log(courses);
  log(news);
  log(events);
  console.timeEnd("parallel");
  log("Time: " + ((performance.now() - start) / 1000).toFixed(2) + " seconds");
}

onRun("seq", loadSequentially);
onRun("par", loadInParallel);
