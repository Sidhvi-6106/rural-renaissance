
        let quickMenuOpen = false;

        document.addEventListener('DOMContentLoaded', function() {
            setTimeout(() => {
                switchVisualization('overview');
            }, 500); 
            addScrollAnimations();
        });
        
        function switchVisualization(type) {
            document.querySelectorAll('.viz-nav-btn').forEach(btn => {
                btn.classList.remove('active', 'solar-gradient', 'text-white');
                btn.classList.add('text-gray-600');
            });
            
            const activeBtn = document.querySelector(`[data-viz="${type}"]`);
            activeBtn.classList.add('active', 'solar-gradient', 'text-white');
            activeBtn.classList.remove('text-gray-600');
            
            document.querySelectorAll('.viz-container').forEach(container => {
                container.classList.remove('active');
            });
            
            document.getElementById(`viz-${type}`).classList.add('active');
        }

        function scrollToSection(sectionId) {
            document.getElementById(sectionId).scrollIntoView({
                behavior: 'smooth'
            });
        }
        
        function showVisualization(type) {
            scrollToSection('visualizations');
            setTimeout(() => {
                switch(type) {
                    case 'home-energy':
                        switchVisualization('impact'); 
                        break;
                    case 'agriculture':
                        switchVisualization('adoption');
                        break;
                    case 'economic':
                        switchVisualization('impact');
                        break;
                }
            }, 800);
        }
        
        function toggleQuickMenu() {
            const menu = document.getElementById('quickMenu');
            quickMenuOpen = !quickMenuOpen;
            
            if (quickMenuOpen) {
                menu.classList.remove('hidden');
                menu.style.animation = 'slideIn 0.3s ease-out forwards';
            } else {
                menu.classList.add('hidden');
            }
        }
        
        function playVideo() {
            alert('Video player would launch here!\n\nThis would show an animated story about:\n• Rural energy access\n• Benefits of solar technology\n• Future outlook');
        }

        function addScrollAnimations() {
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('slide-in');
                        observer.unobserve(entry.target);
                    }
                });
            }, {
                threshold: 0.1
            });

            document.querySelectorAll('.glass-card, .slide-in').forEach(el => {
                observer.observe(el);
            });
        }
