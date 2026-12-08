function delay(message, seconds, callback) {
  setTimeout(() => {
    log(message);
    callback();
  }, seconds * 1000);
}

function greeting() {
  return new Promise((done) => {
    delay("Hello!", 2, () => {
      log("Finished");
      done();
    });
  });
}

function steps() {
  return new Promise((done) => {
    delay("Step 1", 1, () => {
      delay("Step 2", 1, () => {
        delay("Step 3", 1, () => {
          log("Done!");
          done();
        });
      });
    });
  });
}

onRun("hello", greeting);
onRun("steps", steps);
