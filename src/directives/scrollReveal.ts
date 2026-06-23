import type { DirectiveOptions } from 'vue'

// TODO: Scroll-triggered reveals — sections should fade/slide in when
// they scroll into the viewport. Currently the directive sets up the
// hidden initial state and transition but the IntersectionObserver
// callback never reveals the element.
// Fix: Check entry.isIntersecting in the callback and set opacity to 1
// and transform to translateY(0), then unobserve the element.

const scrollReveal: DirectiveOptions = {
  inserted(el) {
    // Set initial hidden state
    el.style.opacity = '0'
    el.style.transform = 'translateY(30px)'
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease'

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((_entry) => {
          // BUG: The callback runs but never updates the element styles.
          // It should check _entry.isIntersecting and reveal the element.
        })
      },
      { threshold: 0.15 }
    )

    observer.observe(el)

    // WORKAROUND: Force-show after 100ms so the page isn't blank.
    // This defeats the purpose of scroll-triggered reveals.
    // Remove this timeout and fix the observer callback instead.
    setTimeout(() => {
      el.style.opacity = '1'
      el.style.transform = 'translateY(0)'
    }, 100)
  },
}

export default scrollReveal
