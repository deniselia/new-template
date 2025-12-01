export function waitForElement(target: string, callback: () => void, interval = 500) {
  var tries = 0;
  var checkExist = setInterval(function () {

    if (document.querySelector(target)) {
      clearInterval(checkExist);
      callback && callback();
    } else {
      tries++;
      if (tries > 200) {
        clearInterval(checkExist);
      }
    }
  }, interval);
}
