$(document).ready(function() {
    "use strict";

    // ── 1. Preloader ─────────────────────────────────────────
    $(window).on('load', function() {
        $('#preloader').fadeOut('slow');
    });

    // Fallback: hide preloader after 3 seconds anyway
    setTimeout(function() {
        if($('#preloader').is(':visible')) {
            $('#preloader').fadeOut('slow');
        }
    }, 3000);

    // ── 2. AOS Initialization ────────────────────────────────
    AOS.init({
        duration: 900,
        once: true,
        offset: 80,
        easing: 'ease-out-cubic'
    });

    // ── 3. Sticky Navbar ─────────────────────────────────────
    $(window).on('scroll', function() {
        var scrollTop = $(window).scrollTop();

        if (scrollTop > 80) {
            $('#main-header').addClass('sticky');
            $('#back-to-top').addClass('show');
        } else {
            $('#main-header').removeClass('sticky');
            $('#back-to-top').removeClass('show');
        }

        // Active nav link highlight
        $('section[id]').each(function() {
            var top = $(this).offset().top - 100;
            var bottom = top + $(this).outerHeight();
            var id = $(this).attr('id');
            if (scrollTop >= top && scrollTop < bottom) {
                $('.nav-link').removeClass('active');
                $('.nav-link[href="#' + id + '"]').addClass('active');
            }
        });
    });

    // ── 4. Typed.js ──────────────────────────────────────────
    if ($('#typed-text').length) {
        new Typed('#typed-text', {
            strings: ['Burgers', 'Pizza', 'Biryani', 'Pasta', 'Desserts', 'Rolls', 'Momos'],
            typeSpeed: 65,
            backSpeed: 40,
            backDelay: 1500,
            startDelay: 300,
            loop: true,
            showCursor: true,
            cursorChar: '|'
        });
    }

    // ── 5. Owl Carousel — Smooth ─────────────────────────────
    if ($('#dishes-slider').length) {
        $('#dishes-slider').owlCarousel({
            loop: true,
            margin: 16,
            autoplay: true,
            autoplayTimeout: 2500,
            autoplayHoverPause: true,
            smartSpeed: 900,
            fluidSpeed: 600,
            autoplaySpeed: 900,
            dragEndSpeed: 600,
            dots: false,
            nav: false,
            animateOut: false,
            animateIn: false,
            mouseDrag: true,
            touchDrag: true,
            pullDrag: true,
            responsive: {
                0:    { items: 2 },
                480:  { items: 3 },
                768:  { items: 4 },
                1024: { items: 5 }
            }
        });
    }

    // ── 6. Smooth Scroll ─────────────────────────────────────
    $(document).on('click', 'a[href^="#"]', function(e) {
        var target = this.hash;
        var $target = $(target);
        if ($target.length) {
            e.preventDefault();
            $('html, body').stop().animate({
                scrollTop: $target.offset().top - 80
            }, 800, 'swing');
            // Close mobile nav
            $('#mainNav').collapse('hide');
        }
    });

    // ── 7. Newsletter form ───────────────────────────────────
    $(document).on('submit', '.newsletter-form', function(e) {
        e.preventDefault();
        var email = $(this).find('input[type="email"]').val().trim();
        if (email) {
            showToast('🎉 Subscribed! Welcome to cheezECHOICE.');
            $(this)[0].reset();
        }
    });

    // ── 8. Add to Cart buttons ───────────────────────────────
    $(document).on('click', '.add-to-cart', function() {
        var name = $(this).closest('.menu-info').find('h4').text();
        showToast('🛒 ' + name + ' added to cart!');
        // Pulse animation on button
        $(this).addClass('btn-pulse');
        setTimeout(() => $(this).removeClass('btn-pulse'), 600);
    });

    // ── 9. Back to top ───────────────────────────────────────
    $('#back-to-top').on('click', function(e) {
        e.preventDefault();
        $('html, body').animate({ scrollTop: 0 }, 600);
    });

    // ── 10. Toast helper ─────────────────────────────────────
    var toastTimer;
    function showToast(msg) {
        clearTimeout(toastTimer);
        var $t = $('<div class="cc-toast">' + msg + '</div>');
        $('body').append($t);
        setTimeout(function() { $t.addClass('show'); }, 10);
        toastTimer = setTimeout(function() {
            $t.removeClass('show');
            setTimeout(function() { $t.remove(); }, 400);
        }, 3000);
    }

    // ── 11. Feature item hover ripple ────────────────────────
    $('.feature-item').on('mouseenter', function() {
        $(this).find('.feature-icon').css('transform', 'scale(1.15) rotate(-5deg)');
    }).on('mouseleave', function() {
        $(this).find('.feature-icon').css('transform', 'scale(1) rotate(0deg)');
    });

    // ── 12. Inject toast + pulse styles dynamically ──────────
    var extraStyle = `
    .cc-toast {
        position: fixed;
        bottom: 30px;
        right: 30px;
        background: #090023;
        color: #fff;
        padding: 14px 22px;
        border-radius: 12px;
        font-family: 'Manrope', sans-serif;
        font-weight: 600;
        font-size: 15px;
        border-left: 4px solid #935eb2;
        box-shadow: 0 10px 30px rgba(0,0,0,0.25);
        transform: translateY(80px);
        opacity: 0;
        transition: all 0.4s cubic-bezier(0.4,0,0.2,1);
        z-index: 9999;
        max-width: 320px;
    }
    .cc-toast.show { transform: translateY(0); opacity: 1; }
    .feature-icon { transition: transform 0.4s cubic-bezier(0.4,0,0.2,1); }
    .btn-pulse { animation: pulse-anim 0.6s ease; }
    @keyframes pulse-anim {
        0%   { transform: scale(1); }
        40%  { transform: scale(0.94); }
        70%  { transform: scale(1.06); }
        100% { transform: scale(1); }
    }
    `;
    $('<style>').text(extraStyle).appendTo('head');

});
