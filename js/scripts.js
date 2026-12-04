// Back-to-top button and other DOM-dependent code wrapped in document.ready
$(document).ready(function () {
    var btn = $('#back-to-top-button');

    $(window).scroll(function () {
        if ($(window).scrollTop() > 300) {
            btn.addClass('show');
        } else {
            btn.removeClass('show');
        }
    });

    btn.on('click', function (e) {
        e.preventDefault();
        const speechBalloon = document.querySelector('.speech-balloon');
        const clickSound = new Audio('assets/sounds/collision_sound.wav');
        $('html, body').animate({ scrollTop: 0 }, '300');
        if (speechBalloon) speechBalloon.innerText = 'back to top!';
        clickSound.play();
    });

    // Play pronunciation audio when the emoji is clicked
    var volumeEmoji = document.getElementById('volumeEmoji');
    if (volumeEmoji) {
        volumeEmoji.addEventListener('click', function () {
            const pronunicationAudio = new Audio('assets/sounds/khang.mp3');
            pronunicationAudio.play();
        });
    }
});


// Toggle navigation menu bar
function toggleNav() {
    document.querySelector('nav').classList.toggle('animated-menu');
    document.querySelector('.nav-toggle-btn').classList.toggle('active');
}


// Change the text interchangably "See More" and "See Less"
function toggleText(linkElement) {
    var collapseId = linkElement.getAttribute('href').substring(1);
    var collapseElement = document.getElementById(collapseId);

    $(collapseElement).on('hidden.bs.collapse', function () {
        linkElement.textContent = '... See More';
    });
    $(collapseElement).on('shown.bs.collapse', function () {
        linkElement.textContent = '... See Less';
    });
}


// Toggle abstract visibility with "See Abstract" and "Hide Abstract" text
function toggleAbstract(linkElement) {
    var collapseId = linkElement.getAttribute('href').substring(1);
    var collapseElement = document.getElementById(collapseId);

    $(collapseElement).on('hidden.bs.collapse', function () {
        linkElement.textContent = 'See Abstract';
    });
    $(collapseElement).on('shown.bs.collapse', function () {
        linkElement.textContent = 'Hide Abstract';
    });
}



// Initialize the toggleText function for each link (excluding abstract toggles)
$(document).ready(function () {
    document.querySelectorAll('[data-toggle="collapse"]:not(.abstract-toggle)').forEach(function (linkElement) {
        toggleText(linkElement);
    });

    // Initialize abstract toggles separately
    document.querySelectorAll('.abstract-toggle').forEach(function (linkElement) {
        toggleAbstract(linkElement);
    });
});


// Scroll to top of a div based on its tag
function scrollToTopDiv(divTag) {
    $(divTag)[0].scrollIntoView({
        behavior: 'smooth',
        block: 'start'
    });
}


// Initialize the toggleText function for each link


// Owl carousel for updates
function initializeOwlCarousel() {
    try {
        // Check if OwlCarousel plugin is loaded
        if (typeof $.fn.owlCarousel === 'undefined') {
            console.error('OwlCarousel plugin not loaded yet, retrying in 500ms...');
            setTimeout(initializeOwlCarousel, 500);
            return;
        }

        var $carousels = $('.owl-carousel');
        if ($carousels.length === 0) {
            console.warn('No .owl-carousel elements found in DOM');
            return;
        }

        console.log('Initializing OwlCarousel for', $carousels.length, 'carousel(s)');

        $carousels.owlCarousel({
            loop: false,
            rewind: false,
            margin: 5,
            nav: true,
            dots: false,
            lazyLoad: false,
            slideBy: 'page',
            responsive: {
                0: { items: 1.75 },
                600: { items: 3 },
                900: { items: 5 },
                1200: { items: 6 }
            }
        });

        console.log('OwlCarousel initialized successfully');
    } catch (error) {
        console.error('Error initializing OwlCarousel:', error);
        // Try again after a delay
        setTimeout(initializeOwlCarousel, 1000);
    }
}

// Touch and mouse event listeners for popup icon (only if present)
let isDragging = false;
let isMobile = 'ontouchstart' in window;
let startEvent = isMobile ? 'touchstart' : 'mousedown';
let moveEvent = isMobile ? 'touchmove' : 'mousemove';
let endEvent = isMobile ? 'touchend' : 'mouseup';
const popupIconContainer = document.querySelector('.popup-icon-container');
const dismissalArea = document.querySelector('.dismissal-area');
const dragSpeechBalloon = document.querySelector('.speech-balloon');

if (popupIconContainer) {
    popupIconContainer.addEventListener(startEvent, (e) => {
        e.preventDefault();
        isDragging = true;
        let clientX = isMobile ? e.touches[0].clientX : e.clientX;
        let clientY = isMobile ? e.touches[0].clientY : e.clientY;

        startX = clientX;
        startY = clientY;
        originalX = popupIconContainer.getBoundingClientRect().left;
        originalY = popupIconContainer.getBoundingClientRect().top;
        if (dismissalArea) dismissalArea.style.display = 'flex';

        if (dragSpeechBalloon) dragSpeechBalloon.classList.add('hidden');
    });

    document.addEventListener(moveEvent, (e) => {
        if (!isDragging) {
            return;
        }

        let clientX = isMobile ? e.touches[0].clientX : e.clientX;
        let clientY = isMobile ? e.touches[0].clientY : e.clientY;

        let x = originalX + (clientX - startX);
        let y = originalY + (clientY - startY);
        popupIconContainer.style.left = `${x}px`;
        popupIconContainer.style.bottom = `calc(100% - ${y}px - ${popupIconContainer.offsetHeight}px)`;
    });

    document.addEventListener(endEvent, (e) => {
        const clickSound = new Audio('assets/sounds/disappear_sound.wav');

        if (!isDragging) {
            return;
        }

        let clientX = isMobile ? e.changedTouches[0].clientX : e.clientX;
        let clientY = isMobile ? e.changedTouches[0].clientY : e.clientY;
        let centerX = window.innerWidth / 2;
        let centerY = window.innerHeight;

        if (Math.abs(clientX - centerX) < 50 && Math.abs(clientY - centerY) < 100) {
            popupIconContainer.classList.add('hidden');
            clickSound.play();
        }

        if (dismissalArea) dismissalArea.style.display = 'none';
        isDragging = false;
    });

    window.addEventListener('scroll', function () {
        let scrollPosition = window.scrollY || document.documentElement.scrollTop;
        if (dragSpeechBalloon) {
            if (scrollPosition > 300) {
                dragSpeechBalloon.classList.add('hidden');
            } else {
                dragSpeechBalloon.classList.remove('hidden');
            }
        }
    });
}


// Update progress bar as user scrolls down
window.onscroll = function () { progressBar() };

function progressBar() {
    var winScroll = document.body.scrollTop || document.documentElement.scrollTop;
    var height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    var scrolled = (winScroll / height) * 100;
    document.getElementById("progressBar").style.width = scrolled + "%";
}


// Scripts to activate/deactivate contact info card 
$(document).ready(function () {
    var overlaybg = document.getElementById('overlay-bg');
    var contactTrigger = document.getElementById('contact-card-trigger');
    var frontEndCard = document.getElementById('front_end_card');

    if (contactTrigger) {
        contactTrigger.onclick = function () {
            overlaybg.style.display = 'flex';
        };
    }

    if (overlaybg) {
        overlaybg.addEventListener('click', function (event) {
            if (event.target === overlaybg) {
                overlaybg.style.display = 'none';
            }
        });
    }

    if (frontEndCard) {
        frontEndCard.addEventListener('click', function () {
            this.classList.toggle('flip');
            const flipAudio = new Audio('assets/sounds/flip_sound.wav');
            flipAudio.play();
        });
    }
});


// Get all filter buttons and change their active status as user clicks
$(document).ready(function () {
    var filterButtonsProject = document.querySelectorAll('#filters-project .filter-button');
    var filterButtonsGithub = document.querySelectorAll('#filters-resources .filter-button');
    var speechBalloon = document.querySelector('.speech-balloon');

    filterButtonsProject.forEach(function (filterButtonProject) {
        filterButtonProject.addEventListener('click', function () {
            filterButtonsProject.forEach(function (flrbtn) {
                flrbtn.classList.remove('active');
            });
            this.classList.add('active');
            if (this.textContent === "perception + manipulation") {
                if (speechBalloon) speechBalloon.innerText = 'see RoPM projects!';
            } else {
                if (speechBalloon) speechBalloon.innerText = 'see ' + this.textContent + ' projects!';
            }
            if (speechBalloon) speechBalloon.classList.remove('hidden');
        });
    });

    filterButtonsGithub.forEach(function (filterButtonGithub) {
        filterButtonGithub.addEventListener('click', function () {
            filterButtonsGithub.forEach(function (flrbtn) {
                flrbtn.classList.remove('active');
            });
            this.classList.add('active');
            if (speechBalloon) speechBalloon.innerText = 'see ' + this.textContent + ' repos!';
            if (speechBalloon) speechBalloon.classList.remove('hidden');
        });
    });


    // Function to update Isotope layout with smooth transitions
    function updateLayout(collapseElement, isExpanding) {

        // Initialize Isotope with vertical layout
        var iso = new Isotope('#projects', {
            itemSelector: '.project',
            layoutMode: 'vertical'
        });

        if (isExpanding) {
            $(collapseElement).css('display', 'none');
            iso.arrange();
            setTimeout(function () {
                $(collapseElement).css('display', '');
                iso.arrange();
            }, 300);
        } else {
            iso.arrange();
            setTimeout(function () {
                $(collapseElement).css('display', 'none');
                iso.arrange();
            }, 300);
        }
    }


    // Bind updateLayout function to the collapsible elements' events
    $('.collapse').on('show.bs.collapse', function () {
        updateLayout(this, true);
    }).on('hide.bs.collapse', function () {
        updateLayout(this, false);
    });
});  // Close the $(document).ready block that started at line 235


// Modified from https://codepen.io/SohRonery/pen/wvvBLyP
// Default view shows papers flagged `selected: true` in _data/research.yaml.
var currentProjectsView = 'featured'; // 'featured' (selected) or 'all'
var currentFilter = '*';
var filterAtribute = 'data-filter';
var $projects = $('#projects').isotope({
    itemcategory: '.project',
    layoutMode: 'vertical'
});

// Update publication cards display, counts, and expand button state
function updatePublicationDisplay() {
    var $allProjects = $projects.children('.project');
    var totalAll = $allProjects.length;
    var $matching = (currentFilter === '*') ?
        $allProjects :
        $projects.children('.project[' + filterAtribute + '="' + currentFilter + '"]');
    
    var matchCount = $matching.length;

    // Mark selected papers as featured; if a category has none selected, show all of it
    var isSelected = function (el) {
        return String($(el).attr('data-selected')).toLowerCase() === 'true';
    };
    var selectedCount = $matching.filter(function () { return isSelected(this); }).length;
    $allProjects.attr('data-featured-rank', 'more');
    $matching.each(function () {
        $(this).attr('data-featured-rank', (selectedCount === 0 || isSelected(this)) ? 'featured' : 'more');
    });
    var featuredCount = (selectedCount === 0) ? matchCount : selectedCount;
    var totalSelected = $allProjects.filter(function () { return isSelected(this); }).length;

    // Update global count labels
    $('.all-count-num').text(totalAll);
    $('.featured-count-num').text(totalSelected);
    $('#pub-matching-count').text(matchCount);

    if (currentProjectsView === 'featured') {
        var selector = (currentFilter === '*') ?
            '.project[data-featured-rank="featured"]' :
            '.project[' + filterAtribute + '="' + currentFilter + '"][data-featured-rank="featured"]';
        
        $projects.isotope({ filter: selector });

        var remainingCount = Math.max(0, matchCount - featuredCount);

        // Header view toggle buttons state
        $('#btn-view-featured').addClass('active');
        $('#btn-view-all').removeClass('active');

        // Bottom expand button
        if (remainingCount > 0) {
            $('#pub-expand-container').show();
            $('#btn-load-more-projects').removeClass('is-expanded');
            $('#btn-load-more-projects .expand-text').text('Show Remaining');
            $('#btn-load-more-projects .expand-chevron').removeClass('fa-chevron-up').addClass('fa-chevron-down');
        } else {
            $('#pub-expand-container').hide();
        }
    } else {
        // 'all' view
        var selector = (currentFilter === '*') ?
            '.project' :
            '.project[' + filterAtribute + '="' + currentFilter + '"]';

        $projects.isotope({ filter: selector });

        // Header view toggle buttons state
        $('#btn-view-all').addClass('active');
        $('#btn-view-featured').removeClass('active');

        // Bottom expand button (offers collapsing back if there are more than featuredLimit items)
        if (matchCount > featuredCount) {
            $('#pub-expand-container').show();
            $('#btn-load-more-projects').addClass('is-expanded');
            $('#btn-load-more-projects .expand-text').text('Show Selected Only');
            $('#btn-load-more-projects .expand-chevron').removeClass('fa-chevron-down').addClass('fa-chevron-up');
        } else {
            $('#pub-expand-container').hide();
        }
    }
}

function initializeIsotopeProjects() {
    updatePublicationDisplay();

    // Category Filter clicks
    $('#filters-project .filter-button').off('click').on('click', function () {
        $('#filters-project .filter-button').removeClass('active');
        $(this).addClass('active');
        currentFilter = $(this).attr('data-filter');
        updatePublicationDisplay();
    });

    // Top view toggle clicks (Featured vs All)
    $('#pub-view-switch .view-switch-btn').off('click').on('click', function () {
        var view = $(this).attr('data-view');
        if (view === currentProjectsView) return;
        currentProjectsView = view;
        updatePublicationDisplay();
    });

    // Bottom expand/collapse button click
    $('#btn-load-more-projects').off('click').on('click', function () {
        if (currentProjectsView === 'featured') {
            currentProjectsView = 'all';
            updatePublicationDisplay();
        } else {
            currentProjectsView = 'featured';
            updatePublicationDisplay();
            // Smoothly scroll back up to the top of research section when collapsing
            var researchOffset = $('#research').offset();
            if (researchOffset) {
                $('html, body').animate({
                    scrollTop: researchOffset.top - 70
                }, 400);
            }
        }
    });
}


// Function to load GitHub repositories and Hugging Face resources
document.addEventListener('DOMContentLoaded', () => {

    const container = document.getElementById('github-cards');
    if (!container) return; // Exit if resources section is not present

    const repoElements = container.querySelectorAll('div[data-url], div[data-hf-id]');

    repoElements.forEach(repoElement => {
        const dataType = repoElement.getAttribute('data-type');

        if (dataType === 'github') {
            // Handle GitHub repositories
            const repoUrl = repoElement.getAttribute('data-url');
            const githubPageMatch = repoUrl.match(/^https?:\/\/(?:www\.)?github\.com\/([^\/]+)\/([^\/?#]+)/);
            const githubApiMatch = repoUrl.match(/^https?:\/\/api\.github\.com\/repos\/([^\/]+)\/([^\/?#]+)/);
            const repoOwner = githubPageMatch?.[1] || githubApiMatch?.[1];
            const repoName = (githubPageMatch?.[2] || githubApiMatch?.[2] || '').replace(/\.git$/, '');
            const repoApiUrl = githubPageMatch
                ? `https://api.github.com/repos/${repoOwner}/${repoName}`
                : repoUrl;
            const repoPageUrl = repoOwner && repoName
                ? `https://github.com/${repoOwner}/${repoName}`
                : repoUrl.replace('api.github.com/repos', 'github.com');

            axios.get(repoApiUrl)
                .then(response => {
                    const { name, description, html_url, stargazers_count, forks_count, language } = response.data;
                    const languageLabel = language || 'Code';
                    const cardHtml = `
                            <div class="repo-header">
                                <i class="far fa-bookmark bookmark-icon"></i>
                                <a href="${html_url}" target="_blank" rel="noopener" class="repo-name">${name}</a>
                            </div>
                            <div class="repo-description">${description || 'No description provided.'}</div>
                            <div class="repo-stats">
                                <i class="fas fa-code language-icon"></i>
                                <span class="language">${languageLabel}</span>
                                <div>
                                    <i class="fas fa-star star-icon"></i>
                                    <span class="stats-number">${stargazers_count}</span>
                                </div>
                                <div>
                                    <i class="fas fa-code-branch fork-icon"></i>
                                    <span class="stats-number">${forks_count}</span>
                                </div>
                            </div>
                    `;

                    repoElement.innerHTML = cardHtml;
                })
                .catch(error => {
                    console.error('Error fetching repository data for', repoUrl, error);
                    const fallbackName = repoName || repoUrl.split('/').pop().replace(/\.git$/, '');
                    repoElement.innerHTML = `
                        <div class="repo-header">
                            <i class="far fa-bookmark bookmark-icon"></i>
                            <a href="${repoPageUrl}" target="_blank" rel="noopener" class="repo-name">${fallbackName}</a>
                        </div>
                        <div class="repo-description">GitHub repository. Live stats could not be loaded right now.</div>
                        <div class="repo-stats">
                            <a href="${repoPageUrl}" target="_blank" rel="noopener">View on GitHub <i class="fas fa-external-link-alt"></i></a>
                        </div>
                    `;
                });
        } else if (dataType === 'huggingface') {
            // Handle Hugging Face datasets, models, and collections
            const hfId = repoElement.getAttribute('data-hf-id');
            const hfType = repoElement.getAttribute('data-hf-type'); // 'dataset', 'model', or 'collection'

            if (hfType === 'collection') {
                const webUrl = hfId.startsWith('http')
                    ? hfId
                    : `https://huggingface.co/collections/${hfId}`;
                const rawName = webUrl.split('/').filter(Boolean).pop() || 'hugging-face-collection';
                const name = rawName
                    .replace(/-[a-f0-9]{8,}$/i, '')
                    .replace(/-/g, ' ')
                    .replace(/\b\w/g, c => c.toUpperCase());

                repoElement.innerHTML = `
                    <div class="repo-header">
                        <img src="assets/img/huggingface-icon.webp" alt="Hugging Face" style="width: 16px; height: 16px; margin-right: 5px; vertical-align: middle;">
                        <a href="${webUrl}" target="_blank" rel="noopener" class="repo-name">${name}</a>
                    </div>
                    <div class="repo-description">Curated Hugging Face collection of related models, datasets, and resources.</div>
                    <div class="repo-stats">
                        <i class="fas fa-layer-group language-icon"></i>
                        <span class="language">collection</span>
                        <a href="${webUrl}" target="_blank" rel="noopener">View collection <i class="fas fa-external-link-alt"></i></a>
                    </div>
                `;
                return;
            }

            const apiUrl = hfType === 'dataset'
                ? `https://huggingface.co/api/datasets/${hfId}`
                : `https://huggingface.co/api/models/${hfId}`;

            const webUrl = hfType === 'dataset'
                ? `https://huggingface.co/datasets/${hfId}`
                : `https://huggingface.co/${hfId}`;

            axios.get(apiUrl)
                .then(response => {
                    const data = response.data;
                    const name = hfId.split('/').pop();

                    // Get description and truncate to 2-3 lines (approximately 200 characters)
                    let description = data.description || data.cardData?.description || 'No description provided.';

                    // Remove markdown headers, links, and excessive whitespace
                    description = description
                        .replace(/^#+\s+/gm, '') // Remove markdown headers
                        .replace(/\[([^\]]+)\]\([^\)]+\)/g, '$1') // Remove markdown links but keep text
                        .replace(/\n+/g, ' ') // Replace newlines with spaces
                        .replace(/\s+/g, ' ') // Normalize whitespace
                        .trim();

                    // Truncate to approximately 200 characters (2-3 lines)
                    const maxLength = 200;
                    if (description.length > maxLength) {
                        description = description.substring(0, maxLength).trim() + '...';
                    }

                    const downloads = data.downloads || 0;
                    const likes = data.likes || 0;

                    const cardHtml = `
                            <div class="repo-header">
                                <img src="assets/img/huggingface-icon.webp" alt="Hugging Face" style="width: 16px; height: 16px; margin-right: 5px; vertical-align: middle;">
                                <a href="${webUrl}" target="_blank" rel="noopener" class="repo-name">${name}</a>
                            </div>
                            <div class="repo-description">${description}</div>
                            <div class="repo-stats">
                                <i class="fas fa-database language-icon"></i>
                                <span class="language">${hfType}</span>
                                <div>
                                    <i class="fas fa-download star-icon"></i>
                                    <span class="stats-number">${downloads.toLocaleString()}</span>
                                </div>
                                <div>
                                    <i class="fas fa-heart fork-icon" style="color: #ff6b6b;"></i>
                                    <span class="stats-number">${likes}</span>
                                </div>
                            </div>
                    `;

                    repoElement.innerHTML = cardHtml;
                })
                .catch(error => {
                    console.error('Error fetching Hugging Face data for', hfId, error);
                    const fallbackName = hfId.split('/').pop();
                    repoElement.innerHTML = `
                        <div class="repo-header">
                            <img src="assets/img/huggingface-icon.webp" alt="Hugging Face" style="width: 16px; height: 16px; margin-right: 5px; vertical-align: middle;">
                            <a href="${webUrl}" target="_blank" rel="noopener" class="repo-name">${fallbackName}</a>
                        </div>
                        <div class="repo-description">Hugging Face resource. Live details could not be loaded right now.</div>
                        <div class="repo-stats">
                            <a href="${webUrl}" target="_blank" rel="noopener">View on Hugging Face <i class="fas fa-external-link-alt"></i></a>
                        </div>
                    `;
                });
        }
    });
});



// Modified from https://codepen.io/SohRonery/pen/wvvBLyP
var itemsPerPageDefault_1 = 6;
var currentNumberPages_1 = 1;
var currentPage_1 = 1;
var currentFilter_1 = '*';
var filterAtribute_1 = 'data-filter';
var pageAtribute_1 = 'data-page-github';
var pagerClass_1 = 'isotope-pager-github';
// var $cards = $('#github-cards').isotope({
//     itemcategory: '.github-card',
//     layoutMode: 'fitRows'
// });
var $cards = $('#github-cards'); // Just select the element without Isotope


// Filter based on input category
function filterCategoryGithub(category) {
    // Use jQuery show/hide instead of Isotope for flexbox compatibility
    if (category === '*') {
        $cards.find('.github-card').show();
    } else {
        $cards.find('.github-card').hide();
        $cards.find(category).show();
    }
}


// Determine items to be categorized and displayed per page
function showPageGithub(n) {
    currentPage_1 = n;
    var category = '.github-card';
    category += (currentFilter_1 != '*') ? '[' + filterAtribute_1 + '="' + currentFilter_1 + '"]' : '';
    category += '[' + pageAtribute_1 + '="' + currentPage_1 + '"]';
    filterCategoryGithub(category);
}


// Update pager indicator when user clicks previous or next button, and disable buttons as needed
function updatePagerGithub() {
    var $isotopePager = ($('.' + pagerClass_1).length == 0) ? $('<div class="' + pagerClass_1 + '"></div>') : $('.' + pagerClass_1);
    $isotopePager.html('');

    var $previous = $('<button class="pager" id="previous-page">&#8592; previous</button>');
    $previous.click(function () {
        if (currentPage_1 > 1) {
            showPageGithub(currentPage_1 - 1);
            updatePagerGithub();
            scrollToTopDiv('#resources');
        }
    });
    if (currentPage_1 === 1) {
        $previous.prop('disabled', true);
    }

    var $next = $('<button class="pager" id="next-page">next &#8594;</button>');
    $next.click(function () {
        if (currentPage_1 < currentNumberPages_1) {
            showPageGithub(currentPage_1 + 1);
            updatePagerGithub();
            scrollToTopDiv('#resources');
        }
    });
    if (currentPage_1 === currentNumberPages_1) {
        $next.prop('disabled', true);
    }

    var $currentPage_1Indicator = $('<span class="current-page">&nbsp; page ' + currentPage_1 + ' of ' + currentNumberPages_1 + ' &nbsp; </span>');

    $previous.appendTo($isotopePager);
    $currentPage_1Indicator.appendTo($isotopePager);
    $next.appendTo($isotopePager);
    $cards.after($isotopePager);
}


// Set pagination
function setPaginationGithub() {
    var SettingsPagesOnItems = function () {
        var itemsLength = $cards.children('.github-card').length;
        var pages = Math.ceil(itemsLength / itemsPerPageDefault_1);
        var item = 1;
        var page = 1;
        var category = '.github-card';
        category += (currentFilter_1 != '*') ? '[' + filterAtribute_1 + '="' + currentFilter_1 + '"]' : '';

        $cards.children(category).each(function () {
            if (item > itemsPerPageDefault_1) {
                page++;
                item = 1;
            }
            $(this).attr(pageAtribute_1, page);
            item++;
        });
        currentNumberPages_1 = page;
    }();

    updatePagerGithub();
}


function initializeIsotopeGithub() {
    // Set number of pages, return to first page,
    setPaginationGithub();
    showPageGithub(1);


    // Filter cards based on category, including change active buttons, filter cards, 
    // set the number of pages, return to the first page, and update the pager indicator 
    $('#filters-resources .filter-button').click(function () {
        $('#filters-resources .filter-button').removeClass('active');
        $(this).addClass('active');
        var filter = $(this).attr('data-filter');
        currentFilter_1 = filter;
        setPaginationGithub();
        showPageGithub(1);
        updatePagerGithub();
    });
}


// // Guarantee correct layouts when all web resources are fully loaded 
// This version is slow --> only re-layout when all the gifs are fully loaded
// $(window).on('load', function() {
//     initializeOwlCarousel();
//     initializeIsotopeProjects();
// });
// This version is faster --> re-layout when all the images are fully loaded, not necessarily all the gifs
$(document).ready(function () {
    // Initialize Owl Carousel immediately to prevent layout issues!
    initializeOwlCarousel();

    var Images = $('img[src$=".jpg"], img[src$=".jpeg"], img[src$=".png"]').get();
    var imageLoadPromises = Images.map(function (img) {
        return new Promise(function (resolve) {
            if (img.complete) {
                resolve();
            } else {
                img.onload = resolve;
                img.onerror = resolve; // Continue even if image fails to load
            }
        });
    });

    Promise.all(imageLoadPromises).then(function () {
        // Only Isotope needs to wait for images because it calculates layout positions based on element sizes
        initializeIsotopeProjects();
        initializeIsotopeGithub(); // Re-enabled to support filtering
    });
});


// Fallback: Re-initialize carousel on window.load if it didn't work on document.ready
$(window).on('load', function () {
    // Check if carousel was successfully initialized
    if ($('.owl-carousel').length > 0 && !$('.owl-carousel').hasClass('owl-loaded')) {
        console.warn('OwlCarousel not initialized on document.ready, trying again on window.load');
        initializeOwlCarousel();
    }
});


// Automatically update year in footer
$(document).ready(function () {
    var currentYearEl = document.getElementById("currentYear");
    if (currentYearEl) {
        currentYearEl.textContent = new Date().getFullYear();
    }
});


// Canvas for particle moves
$(document).ready(function () {
    const canvas = document.getElementById('canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const particles = [];


    // Resize canvas width and height
    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();


    // Class for Particle
    class Particle {

        constructor() {
            this.reset();
        }

        reset() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.vx = (Math.random() - 0.5) * 2;
            this.vy = (Math.random() - 0.5) * 2;
            this.color = 'rgba(255, 255, 255, ' + 0.7 + ')';
            this.lifespan = 100;
        }

        update() {
            this.x += this.vx;
            this.y += this.vy;
            this.color = 'rgba(255, 255, 255, ' + this.lifespan-- / 100 + ')';

            if (this.lifespan <= 0) {
                this.reset();
            }
        }

        draw(ctx) {
            ctx.fillStyle = this.color;
            ctx.beginPath();
            ctx.arc(this.x, this.y, 2, 0, Math.PI * 2);
            ctx.fill();
        }
    }


    // Initialize 101 particles
    for (let i = 0; i < 101; i++) {
        particles.push(new Particle());
    }


    // Make the particles move
    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        particles.forEach(particle => {
            particle.update();
            particle.draw(ctx);
        });

        requestAnimationFrame(animate);
    }

    // Animate the particles only in dark mode
    // function checkAndAnimate() {
    //     if (document.body.classList.contains('dark-theme')) {
    //         animate();
    //     } else {
    //         ctx.clearRect(0, 0, canvas.width, canvas.height);
    //         requestAnimationFrame(checkAndAnimate);
    //     }
    // }

    // Start checking for theme
    // checkAndAnimate();
});  // Close the $(document).ready block for canvas that started at line 647
