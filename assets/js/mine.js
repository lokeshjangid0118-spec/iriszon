      $(document).ready(function() {
            // Prevent body scroll when offcanvas is open
            $('#mobileMenuSidebar').on('show.bs.offcanvas', function () {
                $('body').css('overflow', 'hidden');
            });
            
            $('#mobileMenuSidebar').on('hide.bs.offcanvas', function () {
                $('body').css('overflow', 'auto');
            });
            
            // Active state for bottom navigation
            $('.mobile-bottom-bar .nav-link').on('click', function(e) {
                e.preventDefault();
                $('.mobile-bottom-bar .nav-link').removeClass('active');
                $(this).addClass('active');
            });
            
            // Keyboard navigation for horizontal scroll
            $('.category-scroll-wrapper').on('keydown', function(e) {
                if (e.key === 'ArrowRight') {
                    $(this).scrollLeft($(this).scrollLeft() + 100);
                } else if (e.key === 'ArrowLeft') {
                    $(this).scrollLeft($(this).scrollLeft() - 100);
                }
            });
            
            // Optional: Smooth scroll animation for categories
            $('.category-link').on('click', function(e) {
                const $dropdown = $(this).next('.mega-menu-dropdown');
                if ($dropdown.length === 0) {
                    // No dropdown, allow normal link behavior
                    return true;
                }
            });
        });