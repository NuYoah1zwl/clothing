
        const signInBtn = document.getElementById('signInBtn');
        const modalOverlay = document.getElementById('modalOverlay');
        const modalClose = document.getElementById('modalClose');

        // Show modal when Sign In button is clicked
        signInBtn.addEventListener('click', function(e) {
            e.preventDefault();
            modalOverlay.classList.add('active');
            // document.body.style.overflow = 'hidden'; // Prevent background scrolling
        });

        // Hide modal when close button is clicked
        modalClose.addEventListener('click', function() {
            modalOverlay.classList.remove('active');
            // document.body.style.overflow = 'auto'; // Restore scrolling
        });

        // Hide modal when clicking outside the modal content
        modalOverlay.addEventListener('click', function(e) {
            if (e.target === modalOverlay) {
                modalOverlay.classList.remove('active');
                // document.body.style.overflow = 'auto'; // Restore scrolling
            }
        });

        // Hide modal when pressing Escape key
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape' && modalOverlay.classList.contains('active')) {
                modalOverlay.classList.remove('active');
                // document.body.style.overflow = 'auto'; // Restore scrolling
            }
        });
