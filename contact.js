// ===== EMAILJS INIT =====
// Replace these three values with your actual EmailJS credentials
emailjs.init("ImA6Ng67udlkLJKIU");

document.getElementById('contactForm').addEventListener('submit', function(e) {
  e.preventDefault();
  const status = document.getElementById('formStatus');
  const btn = this.querySelector('.submit-btn');
  const btnText = btn.querySelector('.btn-text');

  btn.disabled = true;
  btnText.textContent = 'Sending...';
  status.textContent = '';

  emailjs.sendForm('service_zo9n7en', 'template_zwig4la', this)
    .then(() => {
      status.textContent = "Message sent! I'll get back to you soon.";
      status.style.color = '#1f2f98';
      this.reset();
    })
    .catch(err => {
      status.textContent = 'Something went wrong. Please try again.';
      status.style.color = '#e74c3c';
      console.error(err);
    })
    .finally(() => {
      btnText.textContent = 'Send Message';
      btn.disabled = false;
    });
});
