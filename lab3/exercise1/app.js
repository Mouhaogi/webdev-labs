function letters(milliseconds) {
  return new Promise((done) => {
    log("A");
    setTimeout(() => {
      log("B");
      done();
    }, milliseconds);
    log("C");
  });
}

function numbers() {
  return new Promise((done) => {
    log("1");
    setTimeout(() => {
      log("2");
      done();
    }, 1000);
    setTimeout(() => log("3"), 0);
    log("4");
  });
}

function timeline() {
  return new Promise((done) => {
    log("Start");
    setTimeout(() => {
      log("Timer 1");
      done();
    }, 2000);
    setTimeout(() => log("Timer 2"), 1000);
    log("End");
  });
}

onRun("a", () => letters(0));
onRun("slow", () => letters(1000));
onRun("b", numbers);
onRun("c", timeline);
