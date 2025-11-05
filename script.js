// Interactive button functionality
document.addEventListener('DOMContentLoaded', function() {
    const testButton = document.getElementById('testButton');
    const messageElement = document.getElementById('message');
    
    if (testButton && messageElement) {
        let clickCount = 0;
        
        testButton.addEventListener('click', function() {
            clickCount++;
            
            const messages = [
                '🎉 Great! The JavaScript is working!',
                '🚀 Coolify deployment test successful!',
                '✨ This is a fully functional static site!',
                '💯 Click count: ' + clickCount,
                '🎯 Perfect for testing deployments!'
            ];
            
            const randomMessage = messages[Math.floor(Math.random() * messages.length)];
            messageElement.textContent = randomMessage;
            messageElement.style.color = '#ffffff';
            
            // Add animation
            messageElement.style.opacity = '0';
            setTimeout(() => {
                messageElement.style.transition = 'opacity 0.5s ease-in';
                messageElement.style.opacity = '1';
            }, 100);
        });
    }
    
    // Add smooth scrolling to all links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Log to console for debugging
    console.log('Static site loaded successfully!');
    console.log('Ready for Coolify deployment testing.');
});
