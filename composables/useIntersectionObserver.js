import { on } from "events";

export function useIntersectionObserver() {
  const observer = ref(null);
  const isIntersecting = ref(false);
  const elRef = ref(null);

  const intersectionObserver = (
    el,
    options = {
      root: null,
      threshold: 0,
    },
  ) => {
    elRef.value = el;
    observer.value = new IntersectionObserver((entries) => {
      entries.forEach((item) => {
        isIntersecting.value = item.isIntersecting;
        console.log("IntersectionObserver entry:", item);
      });
    }, options);
    observer.value.observe(el);
  };
  const unobserve = () => {
    if (observer.value) {
      observer.value.unobserve(elRef.value);
    }
  };

  onUnmounted(() => {
    unobserve();
  });
  return { isIntersecting, intersectionObserver, unobserve, elRef };
}
