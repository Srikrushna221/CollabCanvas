export function throttle(fn, intervalMs) {
  let last = 0;
  let trailingTimeout = null;
  let lastArgs = null;
  return (...args) => {
    const now = Date.now();
    const remaining = intervalMs - (now - last);
    lastArgs = args;
    if (remaining <= 0) {
      last = now;
      fn(...lastArgs);
      lastArgs = null;
      if (trailingTimeout) {
        clearTimeout(trailingTimeout);
        trailingTimeout = null;
      }
    } else if (!trailingTimeout) {
      trailingTimeout = setTimeout(() => {
        last = Date.now();
        fn(...(lastArgs || []));
        lastArgs = null;
        trailingTimeout = null;
      }, remaining);
    }
  };
}




