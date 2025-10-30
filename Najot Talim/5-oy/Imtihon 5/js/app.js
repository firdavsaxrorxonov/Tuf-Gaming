// Variables
const dropdownButton = document.querySelector('.dropdown-button');
const dropdownTitle = document.querySelector('.dropdown-title');
const dropdownMenu = document.querySelector('.dropdown-menu');
const fontSans = document.querySelector('#sans');
const fontSerif = document.querySelector('#serif');
const fontMono = document.querySelector('#mono');
const toggle = document.querySelector('#toggle');
const darkLight = document.querySelector('#dark-light');
const searchInput = document.querySelector('#search-input');
const searchBtn = document.querySelector('.search-btn');
const playBtn = document.querySelector('#play')
const titleNoun = document.querySelector('.title-noun')
const maining1 = document.querySelector('#meaning1')
const maining2 = document.querySelector('#meaning2')
const maining3 = document.querySelector('#meaning3')
const maining4 = document.querySelector('#meaning4')
const synonims = document.querySelector('#synonims')
const example = document.querySelector('#example')
const sourceLink = document.querySelector('.sourse-link')
const play = document.querySelector('#play')
const word = document.querySelector('#word')
const phonetic = document.querySelector('#phonetic')
const sourceText = document.querySelector('.sourse-text')
const titleVerb = document.querySelector('.title-verb')
const sourseLink = document.querySelector('.sourse-link')
const audio = document.querySelector('.audio')
const heroTitle1 = document.querySelector('.hero-title1')
const heroTitle2 = document.querySelector('.hero-title2')
const heroTitle3 = document.querySelector('.hero-title3')
const heroTitle4 = document.querySelector('.hero-title4')
const heroTitle5 = document.querySelector('.hero-title5')
const sourseDiv = document.querySelector('#sourse')
const errorPage = document.querySelector('.error-page')
const errorImg = document.querySelector('#error-img')
const errorHeading = document.querySelector('#error-heading')
const errorText = document.querySelector('#error-text')


// API
searchBtn && searchBtn.addEventListener('click', function (e) {
    e.preventDefault()

    const searchTrim = searchInput.value.trim();
    if (!searchTrim) {
        searchInput.style.borderColor = 'red'
        document.querySelector('.error-message').textContent = 'Whoops, can’t be empty…';

        setTimeout(() => {
            document.querySelector('.error-message').textContent = '';
        }, 3000);
    }

    fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${searchTrim}`, {
        method: "GET"
    })
        .then(response => {
            if (response.status == 200) {
                return response.json()
            }
            if (response.status > 400) {
                errorPage.style.display = 'flex'
            } else {
                errorPage.style.display = 'none'

            }
        })
        .then(data => {
            if (!Array.isArray(data) && searchInput.value != 0) {
            }
            word.textContent = data[0].word;
            play.style.backgroundColor = '#a445ed42'
            playBtn.classList.add('play-button')
            playBtn.innerHTML = '<i class="fa-solid fa-play"></i>'
            phonetic.textContent = data[0].phonetic;
            titleNoun.textContent = data[0].meanings[0].partOfSpeech;
            maining1.textContent = data[0].meanings[0].definitions[0].definition; maining1.classList.add('meanings');
            maining2.textContent = data[0].meanings[0].definitions[1].definition;
            maining2.classList.add('meanings');
            maining3.textContent = data[0].meanings[0].definitions[2].definition;
            maining3.classList.add('meanings');
            maining4.textContent = data[0].meanings[1].definitions[0].definition
            maining4.classList.add('meanings');
            synonims.textContent = data[0].meanings[0].synonyms
            titleVerb.textContent = data[0].meanings[1].partOfSpeech
            example.textContent = data[0].meanings[1].definitions[0].example
            sourseLink.textContent = data[0].sourceUrls
            audio.src = data[0].phonetics[1].audio
            playBtn && playBtn.addEventListener('click', function () {
                if (audio.paused) {
                    audio.play();
                } else {
                    audio.pause();
                }
            })
            heroTitle1.textContent = 'Meaning'
            heroTitle2.textContent = 'Synonyms'
            heroTitle3.textContent = 'Meaning'
            heroTitle4.textContent = 'Source'
            heroTitle5.src = 'images/link.svg'
            sourseDiv.classList.add('sourse')
        })
        .catch(error => {
            console.log(error);

        })

})

// Dropdown button uchun funksiya
dropdownButton && dropdownButton.addEventListener('click', function () {
    dropdownMenu.style.display = (dropdownMenu.style.display === 'block') ? 'none' : 'block';
});


const savingFont = localStorage.getItem('fontFamily');
if (savingFont) {
    document.body.style.fontFamily = savingFont;
    document.querySelectorAll('*:not(i)').forEach(element => {
        element.style.fontFamily = savingFont;
    });
    dropdownTitle.textContent = savingFont === 'sans-serif' ? 'Sans Serif' : savingFont === 'serif' ? 'Serif' : 'Mono';
}

fontSans && fontSans.addEventListener('click', function () {
    dropdownTitle.textContent = 'Sans Serif';
    dropdownMenu.style.display = 'none';
    document.body.style.fontFamily = 'sans-serif';
    document.querySelectorAll('*:not(i)').forEach(element => {
        element.style.fontFamily = 'sans-serif';
    });

    if (fontSerif && fontMono) {
        fontSerif.style.fontFamily = 'serif';
        fontMono.style.fontFamily = 'monospace';
    }

    localStorage.setItem('fontFamily', 'sans-serif');
});

fontSerif && fontSerif.addEventListener('click', function () {
    dropdownTitle.textContent = 'Serif';
    dropdownMenu.style.display = 'none';
    document.body.style.fontFamily = 'serif';
    document.querySelectorAll('*:not(i)').forEach(element => {
        element.style.fontFamily = 'serif';
    });

    if (fontSans && fontMono) {
        fontSans.style.fontFamily = 'sans-serif';
        fontMono.style.fontFamily = 'monospace';
    }


    localStorage.setItem('fontFamily', 'serif');
});

fontMono && fontMono.addEventListener('click', function () {
    dropdownTitle.textContent = 'Mono';
    dropdownMenu.style.display = 'none';
    document.body.style.fontFamily = 'monospace';
    document.querySelectorAll('*:not(i)').forEach(element => {
        element.style.fontFamily = 'monospace';
    });

    if (fontSerif && fontSans) {

        fontSans.style.fontFamily = 'sans-serif';
        fontSerif.style.fontFamily = 'serif';
    }

    localStorage.setItem('fontFamily', 'monospace');
});


// Domla tepada ishlatilgan :not selektorini stackoverflow dan oldim gpt emas




// Dark mode holatini localStoragega saqlash va tiklash
const savingMode = localStorage.getItem('darkModeOn');
if (savingMode === 'true') {
    toggle.checked = true;
    darkMode(true);
} else {
    toggle.checked = false;
    darkMode(false);
}

// Toggle
toggle && toggle.addEventListener('change', function () {
    localStorage.setItem('darkModeOn', this.checked);
    darkMode(this.checked);
});

// Dark mode funksiyasi
function darkMode(isDark) {
    document.body.classList.toggle('dark-mode', isDark);
    document.body.classList.toggle('dark-mode-bg', isDark);
    searchInput.style.backgroundColor = isDark ? '#1F1F1F' : '#F4F4F4';
    darkLight.style.color = isDark ? '#1F1F1F' : '#F4F4F4';
    dropdownMenu.style.backgroundColor = isDark ? '#1F1F1F' : 'white';
    maining1.style.color = isDark ? 'white' : '#2D2D2D';
    maining2.style.color = isDark ? 'white' : '#2D2D2D';
    maining3.style.color = isDark ? 'white' : '#2D2D2D';
    maining4.style.color = isDark ? 'white' : '#2D2D2D';
    dropdownMenu.style.boxShadow = isDark
        ? '0px 5px 30px 0px rgba(164, 69, 237, 1)'
        : '0px 5px 30px 0px #0000001A';
    darkLight.src = isDark ? 'images/dark-moon.svg' : 'images/moon.svg';
    document.querySelector('.error-message').style.color = 'red'
    sourceText.style.color = '#757575'
}


searchBtn && searchBtn.addEventListener('click', e => {
    e.preventDefault()
    if (searchInput.value.length == 0) {
        searchInput.style.borderColor = 'red'
        document.querySelector('.error-message').textContent = 'Whoops, can’t be empty…';

        setTimeout(() => {
            document.querySelector('.error-message').textContent = '';
        }, 3000);
    }

})
