export const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0 }
};

export const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.16 } }
};

export const shimmer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 1.2, ease: 'easeOut' }
  }
};

export const cardHover = {
  hover: { y: -10, scale: 1.01, transition: { duration: 0.35, ease: 'easeOut' } }
};
