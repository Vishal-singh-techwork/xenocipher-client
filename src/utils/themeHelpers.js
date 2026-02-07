/* global $ */
// Theme Helper Functions for React Integration
export const reinitializeCarousels = () => {
    if (typeof window !== 'undefined' && window.$ && typeof window.$.fn.owlCarousel !== 'undefined') {
        try {
            // Destroy existing carousels first
            $('.owl-carousel').each(function () {
                const $carousel = $(this);
                if ($carousel.data('owl.carousel')) {
                    $carousel.trigger('destroy.owl.carousel');
                    $carousel.removeClass('owl-loaded owl-drag');
                }
            });

            // Small delay to ensure DOM is ready
            setTimeout(() => {
                if (window.reinitializeTheme) {
                    window.reinitializeTheme();
                }
            }, 100);
        } catch (error) {
            console.error('Error reinitializing carousels:', error);
        }
    }
};

export const reinitializeSwiper = () => {
    if (typeof window !== 'undefined' && typeof window.Swiper !== 'undefined' && window.$) {
        try {
            // Re-trigger the Swiper initialization logic from script.js if available
            // but for product details, we often need to manualy re-init to sync thumbs
            const $thumb = $('#shop-details-one__thumb');
            const $carousel = $('#shop-details-one__carousel');

            if ($thumb.length && $carousel.length) {
                const testimonialsThumb = new window.Swiper('#shop-details-one__thumb', {
                    slidesPerView: 3,
                    spaceBetween: 0,
                    speed: 1400,
                    watchSlidesVisibility: true,
                    watchSlidesProgress: true,
                    loop: true,
                    autoplay: { delay: 5000 }
                });

                new window.Swiper('#shop-details-one__carousel', {
                    observer: true,
                    observeParents: true,
                    loop: true,
                    speed: 1400,
                    mousewheel: false,
                    slidesPerView: 1,
                    autoplay: { delay: 5000 },
                    thumbs: { swiper: testimonialsThumb },
                    navigation: {
                        nextEl: '#product-details__swiper-button-next',
                        prevEl: '#product-details__swiper-button-prev'
                    }
                });
            }
        } catch (error) {
            console.error('Error reinitializing Swiper:', error);
        }
    }
};

export const initializeOdometer = () => {
    if (typeof window !== 'undefined' && window.$ && typeof window.$.fn.appear !== 'undefined') {
        try {
            $('.odometer').each(function () {
                const $this = $(this);
                const countTo = $this.attr('data-count');

                if (countTo && !$this.hasClass('odometer-initialized')) {
                    $this.addClass('odometer-initialized');

                    $this.appear(function () {
                        if (typeof Odometer !== 'undefined') {
                            const od = new Odometer({
                                el: this,
                                value: 0,
                                format: '',
                                theme: 'default'
                            });
                            od.update(countTo);
                        } else {
                            // Fallback if Odometer is not loaded
                            $this.text(countTo);
                        }
                    }, { accY: -50 });
                }
            });
        } catch (error) {
            console.error('Error initializing odometer:', error);
        }
    }
};

export const initializeTabs = () => {
    if (typeof window !== 'undefined' && window.$) {
        try {
            $('.tabs-box').each(function () {
                const $tabsBox = $(this);
                const $tabButtons = $tabsBox.find('.tab-btn');
                const $tabs = $tabsBox.find('.tab');

                $tabButtons.off('click').on('click', function (e) {
                    e.preventDefault();
                    const $this = $(this);
                    const target = $this.attr('data-tab');

                    $tabButtons.removeClass('active-btn');
                    $this.addClass('active-btn');

                    $tabs.removeClass('active-tab').hide();
                    $(target).addClass('active-tab').fadeIn(300);
                });

                // Initialize first tab
                const $activeBtn = $tabButtons.filter('.active-btn');
                if ($activeBtn.length) {
                    const target = $activeBtn.attr('data-tab');
                    $tabs.hide();
                    $(target).show().addClass('active-tab');
                }
            });
        } catch (error) {
            console.error('Error initializing tabs:', error);
        }
    }
};

export const initializeQuantityControls = () => {
    if (typeof window !== 'undefined' && window.$) {
        try {
            const $ = window.$;
            $('.add').off('click').on('click', function () {
                const $input = $(this).prev();
                if ($input.val() < 999) {
                    $input.val(+$input.val() + 1);
                }
            });
            $('.sub').off('click').on('click', function () {
                const $input = $(this).next();
                if ($input.val() > 1) {
                    $input.val(+$input.val() - 1);
                }
            });
        } catch (error) {
            console.error('Error initializing quantity controls:', error);
        }
    }
};

export const initializeProductTabs = () => {
    if (typeof window !== 'undefined' && window.$) {
        try {
            const $ = window.$;
            const $productAllTab = $('.product__all-tab');
            if ($productAllTab.length) {
                $productAllTab.find('.tabs-button-box .tab-btn-item').off('click').on('click', function (e) {
                    e.preventDefault();
                    const $target = $($(this).attr('data-tab'));
                    if (!$target.hasClass('actve-tab')) {
                        $productAllTab.find('.tabs-button-box .tab-btn-item').removeClass('active-btn-item');
                        $(this).addClass('active-btn-item');
                        $productAllTab.find('.tabs-content-box .tab-content-box-item').removeClass('tab-content-box-item-active');
                        $target.addClass('tab-content-box-item-active');
                    }
                });
            }
        } catch (error) {
            console.error('Error initializing product tabs:', error);
        }
    }
};

export const initializeAccordion = () => {
    if (typeof window !== 'undefined' && window.$) {
        try {
            $('.accrodion-grp').each(function () {
                const $this = $(this);
                const accrodionName = $this.data("grp-name");
                const $accordion = $this.find(".accrodion");
                $this.addClass(accrodionName);
                $this.find(".accrodion .accrodion-content").hide();
                $this.find(".accrodion.active").find(".accrodion-content").show();
                $accordion.each(function () {
                    $(this).find(".accrodion-title").off('click').on("click", function (e) {
                        e.preventDefault();
                        if (!$(this).parent().hasClass("active")) {
                            $this.find(".accrodion").removeClass("active");
                            $this.find(".accrodion-content").slideUp();
                            $(this).parent().addClass("active");
                            $(this).parent().find(".accrodion-content").slideDown();
                        }
                    });
                });
            });
        } catch (error) {
            console.error('Error initializing accordion:', error);
        }
    }
};

export const initializeMarquee = () => {
    if (typeof window !== 'undefined' && window.$ && typeof window.$.fn.marquee !== 'undefined') {
        try {
            const $marqueeMode = $('.marquee_mode');
            const $marqueeMode2 = $('.marquee_mode-2');

            const init = ($el) => {
                if ($el.length && !$el.attr('data-marquee-init')) {
                    $el.attr('data-marquee-init', 'true').marquee({
                        speed: 30,
                        gap: 0,
                        delayBeforeStart: 0,
                        direction: 'left',
                        duplicated: true,
                        pauseOnHover: true,
                        startVisible: true
                    });
                }
            };

            init($marqueeMode);
            init($marqueeMode2);
        } catch (error) {
            console.error('Error initializing marquee:', error);
        }
    }
};

export const initializeCurvedCircle = () => {
    if (typeof window !== 'undefined' && window.$ && typeof window.$.fn.circleType !== 'undefined') {
        try {
            const $portfolioOneCurvedCircle = $('.portfolio-one__curved-circle');
            const $servicesTwoCurvedCircle = $('.services-two__curved-circle');

            if ($portfolioOneCurvedCircle.length) {
                $portfolioOneCurvedCircle.circleType({
                    position: 'absolute',
                    dir: 1,
                    radius: 79.5,
                    forceHeight: true,
                    forceWidth: true
                });
            }
            if ($servicesTwoCurvedCircle.length) {
                $servicesTwoCurvedCircle.circleType({
                    position: 'absolute',
                    dir: 1,
                    radius: 73.6,
                    forceHeight: true,
                    forceWidth: true
                });
            }
        } catch (error) {
            console.error('Error initializing curved circle:', error);
        }
    }
};

export const cleanupTheme = () => {
    if (typeof window !== 'undefined' && window.$) {
        try {
            // Destroy all owl carousels
            $('.owl-carousel').each(function () {
                const $carousel = $(this);
                if ($carousel.data('owl.carousel')) {
                    $carousel.trigger('destroy.owl.carousel');
                }
            });

            // Remove odometer initialized class
            $('.odometer').removeClass('odometer-initialized');

            // Clean up event listeners
            $('.tab-btn').off('click');
        } catch (error) {
            console.error('Error cleaning up theme:', error);
        }
    }
};

export const initializeCountdown = () => {
    if (typeof window !== 'undefined' && window.$ && typeof window.$.fn.countdown !== 'undefined') {
        try {
            const $comingSoonCountdown = $('.coming-soon-countdown');
            const $eventOneCountdown = $('.event-one-countdown');

            const init = ($el) => {
                if ($el.length && !$el.attr('data-countdown-init')) {
                    $el.attr('data-countdown-init', 'true');
                    const countDate = $el.data('countdown-time');
                    if (countDate) {
                        $el.countdown(countDate, function (event) {
                            $(this).html(
                                `<li><div class="box"><span class="days">${event.strftime('%D')}</span><span class="timeRef">days</span></div></li>` +
                                `<li><div class="box"><span class="hours">${event.strftime('%H')}</span><span class="timeRef clr-1">hrs</span></div></li>` +
                                `<li><div class="box"><span class="minutes">${event.strftime('%M')}</span><span class="timeRef clr-2">mins</span></div></li>` +
                                `<li><div class="box"><span class="seconds">${event.strftime('%S')}</span><span class="timeRef clr-3">secs</span></div></li>`
                            );
                        });
                    }
                }
            };

            init($comingSoonCountdown);
            init($eventOneCountdown);
        } catch (error) {
            console.error('Error initializing countdown:', error);
        }
    }
};

export const initializeMagnificPopup = () => {
    if (typeof window !== 'undefined' && window.$ && typeof window.$.fn.magnificPopup !== 'undefined') {
        try {
            const $videoPopup = $('.video-popup');
            const $imgPopup = $('.img-popup');

            if ($videoPopup.length) {
                $videoPopup.magnificPopup({
                    type: "iframe",
                    mainClass: "mfp-fade",
                    removalDelay: 160,
                    preloader: true,
                    fixedContentPos: false
                });
            }

            if ($imgPopup.length) {
                const groups = {};
                $imgPopup.each(function () {
                    const id = parseInt($(this).attr("data-group"), 10);
                    groups[id] = groups[id] || [];
                    groups[id].push(this);
                });
                Object.values(groups).forEach(group => {
                    $(group).magnificPopup({
                        type: "image",
                        closeOnContentClick: true,
                        closeBtnInside: false,
                        gallery: { enabled: true }
                    });
                });
            }
        } catch (error) {
            console.error('Error initializing magnific popup:', error);
        }
    }
};
