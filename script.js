// Simple micro-interaction for the hero display mockup
  const displayText = document.getElementById('display-text');
  const displayStage = document.getElementById('display-stage');
  const messages = ['HELP', 'THANK YOU!', 'TAXIII', 'STOP', 'HELLO'];
  let currentIdx = 0;

  displayStage.addEventListener('click', () => {
    // Fade out
    displayText.style.opacity = '0';
    displayText.style.transform = 'scale(0.9) rotate(-2deg)';
    
    setTimeout(() => {
      currentIdx = (currentIdx + 1) % messages.length;
      displayText.innerText = messages[currentIdx];
      
      // Dynamic scaling for long text
      if (messages[currentIdx].length > 6) {
        displayText.style.fontSize = '80px';
      } else {
        displayText.style.fontSize = ''; // Use CSS default
      }
      
      // Fade in
      displayText.style.opacity = '1';
      displayText.style.transform = 'scale(1) rotate(0deg)';
    }, 200);
  });

  // Reveal effect on scroll for feature cards
  const observerOptions = {
    threshold: 0.1
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('translate-y-0', 'opacity-100');
        entry.target.classList.remove('translate-y-8', 'opacity-0');
      }
    });
  }, observerOptions);

  document.querySelectorAll('#features > div > div > div').forEach(card => {
    card.classList.add('transform', 'transition-all', 'duration-700', 'translate-y-8', 'opacity-0');
    observer.observe(card);
  });