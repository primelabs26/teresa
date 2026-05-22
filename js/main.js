// ===== Header Scroll Effect =====
const header = document.getElementById('header');
const floatCta = document.getElementById('floatCta');

window.addEventListener('scroll', () => {
  if (window.scrollY > 60) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }
  
  if (window.scrollY > 700) {
    floatCta.classList.add('show');
  } else {
    floatCta.classList.remove('show');
  }
});

// ===== Reveal Animation on Scroll =====
const revealElements = document.querySelectorAll('.reveal:not(.in)');
const observerOptions = {
  threshold: 0.12,
  rootMargin: '0px 0px -40px 0px'
};

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('in');
      revealObserver.unobserve(entry.target);
    }
  });
}, observerOptions);

revealElements.forEach(el => revealObserver.observe(el));

// ===== Form Submission =====
document.getElementById('formSubmit').addEventListener('click', () => {
  const name = document.getElementById('f-name').value.trim();
  const org = document.getElementById('f-org').value.trim();
  const tel = document.getElementById('f-tel').value.trim();
  
  if (!name || !org || !tel) {
    alert('성함, 병원·기관명, 연락처는 필수 입력 항목입니다.');
    return;
  }
  
  // Form Data Collection
  const formData = {
    name: name,
    organization: org,
    role: document.getElementById('f-role').value.trim(),
    phone: tel,
    environment: document.getElementById('f-env').value,
    message: document.getElementById('f-msg').value.trim(),
    timestamp: new Date().toISOString()
  };
  
  // TODO: Connect to your submission URL/API here
  // Example:
  // fetch('YOUR_SUBMISSION_URL', { 
  //   method: 'POST', 
  //   headers: { 'Content-Type': 'application/json' },
  //   body: JSON.stringify(formData) 
  // })
  
  console.log('Form submitted:', formData);
  
  // Show success screen
  document.getElementById('formInner').style.display = 'none';
  document.getElementById('formSuccess').classList.add('show');
});

// ===== Mobile Menu Toggle =====
document.getElementById('menuToggle').addEventListener('click', () => {
  document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
});
