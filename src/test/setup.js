// jsdom has no IntersectionObserver, which Motion's whileInView/useInView create
// on mount. This stub reports every observed element as visible straight away,
// so tests see the final revealed state rather than the hidden initial one.
class IntersectionObserverStub {
  constructor(callback) {
    this.callback = callback;
  }
  observe(target) {
    // Real observers report asynchronously; firing inside observe() breaks
    // callers that set up their teardown handle right after calling it.
    queueMicrotask(() => this.callback([{ isIntersecting: true, intersectionRatio: 1, target }], this));
  }
  unobserve() {}
  disconnect() {}
  takeRecords() {
    return [];
  }
}

if (typeof window !== "undefined" && !("IntersectionObserver" in window)) {
  window.IntersectionObserver = IntersectionObserverStub;
}
