function checkServer() {
  return new Promise((resolve, reject) => {
    if (Math.random() < 0.5) {
      resolve("Server is online");
    } else {
      reject("Server is unavailable");
    }
  });
}

onRun("check", () => {
  return checkServer()
    .then((message) => log(message))
    .catch((error) => logError(error))
    .finally(() => log("Request finished."));
});
