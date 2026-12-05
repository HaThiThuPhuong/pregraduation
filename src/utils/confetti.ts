import confetti from 'canvas-confetti';

export function fireCelebrationConfetti() {
  const count = 200;
  const defaults = {
    origin: { y: 0.7 },
    colors: ['#f472b6', '#fb7185', '#fda4af', '#f43f5e', '#fed7aa', '#fde047', '#e879f9', '#ffffff'],
  };

  function fire(particleRatio: number, opts: confetti.Options) {
    confetti({
      ...defaults,
      ...opts,
      particleCount: Math.floor(count * particleRatio),
    });
  }

  fire(0.25, {
    spread: 26,
    startVelocity: 55,
  });
  fire(0.2, {
    spread: 60,
  });
  fire(0.35, {
    spread: 100,
    decay: 0.91,
    scalar: 0.8,
  });
  fire(0.1, {
    spread: 120,
    startVelocity: 25,
    decay: 0.92,
    scalar: 1.2,
  });
  fire(0.1, {
    spread: 120,
    startVelocity: 45,
  });
}

export function fireGiftPopConfetti(x = 0.5, y = 0.5) {
  confetti({
    particleCount: 60,
    spread: 70,
    origin: { x, y },
    colors: ['#fb7185', '#f472b6', '#fbcfe8', '#fef08a', '#ffffff'],
  });
}
