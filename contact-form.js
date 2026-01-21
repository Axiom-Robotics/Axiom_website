// Initialize Supabase client
const SUPABASE_URL = 'https://uucghttximmtkenrgzno.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InV1Y2dodHR4aW1tdGtlbnJnem5vIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjAwODA3NjQsImV4cCI6MjA3NTY1Njc2NH0._ppbF8XHL-FSx6ImR5Xo8dxlVzRPzzl4dCqgU_NFAqs';

const supabase = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

// Handle form submission
document.addEventListener('DOMContentLoaded', function() {
    const contactForm = document.getElementById('contactForm');
    const submitBtn = document.getElementById('submitBtn');
    const formStatus = document.getElementById('formStatus');

    if (contactForm) {
        contactForm.addEventListener('submit', async function(e) {
            e.preventDefault();

            const name = document.getElementById('name').value.trim();
            const email = document.getElementById('email').value.trim();
            const message = document.getElementById('message').value.trim();

            if (!name || !email || !message) {
                formStatus.style.color = '#ff4444';
                formStatus.textContent = 'Please fill in all fields.';
                return;
            }

            submitBtn.disabled = true;
            submitBtn.textContent = 'Sending...';
            submitBtn.style.opacity = '0.7';
            formStatus.textContent = '';

            try {
                const { data, error } = await supabase.functions.invoke('resend-email', {
                    body: {
                        name: name,
                        email: email,
                        message: message
                    }
                });

                if (error) {
                    throw error;
                }

                formStatus.style.color = '#00d4ff';
                formStatus.textContent = 'Message sent successfully! We will get back to you soon.';
                contactForm.reset();

                setTimeout(() => {
                    formStatus.textContent = '';
                }, 5000);

            } catch (error) {
                console.error('Error sending email:', error);
                formStatus.style.color = '#ff4444';
                formStatus.textContent = 'Failed to send message. Please email us directly at infoaxiom.ai@gmail.com';
            } finally {
                submitBtn.disabled = false;
                submitBtn.textContent = 'Send Message';
                submitBtn.style.opacity = '1';
            }
        });
    }
});
