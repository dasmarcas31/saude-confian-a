    // Initialize Icons
        lucide.createIcons();

        // Simple Single Page Routing logic
        function showSection(id) {
            // Hide all sections
            document.querySelectorAll('.tab-content').forEach(section => {
                section.classList.remove('active');
            });
            // Show selected section
            document.getElementById(id).classList.add('active');
            // Scroll to top
            window.scrollTo(0,0);
        }