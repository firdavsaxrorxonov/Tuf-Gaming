const firstCard = document.querySelector('#card-1');
const secondCard = document.querySelector('#card-2');
const thirdCard = document.querySelector('#card-3');
const counterElement = document.querySelector('#counter');
const closeModal = document.querySelector('#closeModalBtn')
const modal = document.querySelector('#myModal')

let counter = 0;

closeModal.addEventListener('click', function() {
    modal.style.display = 'none'
location.reload()
} )


function updateCounter() {
    counterElement.textContent = `${counter}`;
}

function getRandomColor() {
    const letters = ['blue', 'red', 'green', 'purple', 'black', 'aqua'];
    return letters[Math.floor(Math.random() * letters.length)];
}

function handleCardClick(card) {
    counter++;
    const color = getRandomColor();
    card.style.background = color;
    updateCounter();

    // Check if all three cards have the same background color
    if (
        firstCard.style.backgroundColor === secondCard.style.backgroundColor &&
        firstCard.style.backgroundColor === thirdCard.style.backgroundColor
    ) {
        startConfetti();
        modal.style.display = 'block'
    }
}

function startConfetti() {
    'use strict';

    var random = Math.random, cos = Math.cos, sin = Math.sin, PI = Math.PI, PI2 = PI * 2, timer = undefined, frame = undefined, confetti = [];

    var particles = 10,
        spread = 40,
        sizeMin = 3,
        sizeMax = 12 - sizeMin,
        eccentricity = 10,
        deviation = 100,
        dxThetaMin = -.1,
        dxThetaMax = -dxThetaMin - dxThetaMin,
        dyMin = .13,
        dyMax = .18,
        dThetaMin = .4,
        dThetaMax = .7 - dThetaMin;

    var colorThemes = [
        function () {
            return color(200 * random() | 0, 200 * random() | 0, 200 * random() | 0);
        },
        function () {
            var black = 200 * random() | 0; return color(200, black, black);
        },
        function () {
            var black = 200 * random() | 0; return color(black, 200, black);
        },
        function () {
            var black = 200 * random() | 0; return color(black, black, 200);
        },
        function () {
            return color(200, 100, 200 * random() | 0);
        },
        function () {
            return color(200 * random() | 0, 200, 200);
        },
        function () {
            var black = 256 * random() | 0; return color(black, black, black);
        },
        function () {
            return colorThemes[random() < .5 ? 1 : 2]();
        },
        function () {
            return colorThemes[random() < .5 ? 3 : 5]();
        },
        function () {
            return colorThemes[random() < .5 ? 2 : 4]();
        }
    ];

    function color(r, g, b) {
        return 'rgb(' + r + ',' + g + ',' + b + ')';
    }

    var container = document.createElement('div');
    container.style.position = 'fixed';
    container.style.top = '0';
    container.style.left = '0';
    container.style.width = '100%';
    container.style.height = '0';
    container.style.overflow = 'visible';
    container.style.zIndex = '9999';
    document.body.appendChild(container);

    function Confetto(theme) {
        this.frame = 0;
        this.outer = document.createElement('div');
        this.inner = document.createElement('div');
        this.outer.appendChild(this.inner);

        var outerStyle = this.outer.style, innerStyle = this.inner.style;
        outerStyle.position = 'absolute';
        outerStyle.width = (sizeMin + sizeMax * random()) + 'px';
        outerStyle.height = (sizeMin + sizeMax * random()) + 'px';
        innerStyle.width = '100%';
        innerStyle.height = '100%';
        innerStyle.backgroundColor = theme();

        outerStyle.perspective = '50px';
        outerStyle.transform = 'rotate(' + (360 * random()) + 'deg)';
        this.axis = 'rotate3D(' +
            cos(360 * random()) + ',' +
            cos(360 * random()) + ',0,';
        this.theta = 360 * random();
        this.dTheta = dThetaMin + dThetaMax * random();
        innerStyle.transform = this.axis + this.theta + 'deg)';

        this.x = window.innerWidth * random();
        this.y = -deviation;
        this.dx = sin(dxThetaMin + dxThetaMax * random());
        this.dy = dyMin + dyMax * random();
        outerStyle.left = this.x + 'px';
        outerStyle.top = this.y + 'px';

        this.update = function (height, delta) {
            this.frame += delta;
            this.x += this.dx * delta;
            this.y += this.dy * delta;
            this.theta += this.dTheta * delta;
            outerStyle.left = this.x + 'px';
            outerStyle.top = this.y + 'px';
            return this.y > height + deviation;
        };
    }

    function poof() {
        var theme = colorThemes[0];
        (function addConfetto() {
            var confetto = new Confetto(theme);
            confetti.push(confetto);
            container.appendChild(confetto.outer);
            timer = setTimeout(addConfetto, spread * random());
        })(0);

        var prev = undefined;
        var startTime = Date.now();
        requestAnimationFrame(function loop(timestamp) {
            var delta = prev ? timestamp - prev : 0;
            prev = timestamp;
            var height = window.innerHeight;

            if (Date.now() - startTime > 7000) {
                cancelAnimationFrame(frame);
                container.remove();
                return;
            }

            for (var i = confetti.length - 1; i >= 0; --i) {
                if (confetti[i].update(height, delta)) {
                    container.removeChild(confetti[i].outer);
                    confetti.splice(i, 1);
                }
            }

            if (timer || confetti.length) return frame = requestAnimationFrame(loop);
            document.body.removeChild(container);
            frame = undefined;
        });
    }

    poof();
}

firstCard.addEventListener('click', () => handleCardClick(firstCard));
secondCard.addEventListener('click', () => handleCardClick(secondCard));
thirdCard.addEventListener('click', () => handleCardClick(thirdCard));
