function openNav() {
    document.getElementById("mySidenav").style.width = "250px";
}

function closeNav() {
    document.getElementById("mySidenav").style.width = "0";
}

window.addEventListener('scroll', function () {
    const box = document.querySelector('.sidenav');
    if (window.scrollY > 5) {
        box.style.transform = 'translateY(-36px)'; /* Divni 4px tepaga siljitish */
    } else {
        box.style.transform = 'translateY(0px)'; /* Divni asl holatiga qaytarish */
    }
});

function myFunc1() {
    document.getElementById("dot1").style.background = "rgba(14, 20, 34, 1)";
    document.getElementById("dot2").style.background = "rgba(182, 183, 188, 1)";
    document.getElementById("dot3").style.background = "rgba(182, 183, 188, 1)";
    document.getElementById("dot4").style.background = "rgba(182, 183, 188, 1)";
    document.getElementById("product1").style.display = "block";
    document.getElementById("product2").style.display = "none";
    document.getElementById("product3").style.display = "none";
    document.getElementById("product4").style.display = "none";
}

function myFunc2() {
    document.getElementById("dot1").style.background = "rgba(182, 183, 188, 1)";
    document.getElementById("dot2").style.background = "rgba(14, 20, 34, 1)";
    document.getElementById("dot3").style.background = "rgba(182, 183, 188, 1)";
    document.getElementById("dot4").style.background = "rgba(182, 183, 188, 1)";
    document.getElementById("product1").style.display = "none";
    document.getElementById("product2").style.display = "block";
    document.getElementById("product3").style.display = "none";
    document.getElementById("product4").style.display = "none";
}

function myFunc3() {
    document.getElementById("dot1").style.background = "rgba(182, 183, 188, 1)";
    document.getElementById("dot2").style.background = "rgba(182, 183, 188, 1)";
    document.getElementById("dot3").style.background = "rgba(14, 20, 34, 1)";
    document.getElementById("dot4").style.background = "rgba(182, 183, 188, 1)";
    document.getElementById("product1").style.display = "none";
    document.getElementById("product2").style.display = "none";
    document.getElementById("product3").style.display = "block";
    document.getElementById("product4").style.display = "none";
}

function myFunc4() {
    document.getElementById("dot1").style.background = "rgba(182, 183, 188, 1)";
    document.getElementById("dot2").style.background = "rgba(182, 183, 188, 1)";
    document.getElementById("dot3").style.background = "rgba(182, 183, 188, 1)";
    document.getElementById("dot4").style.background = "rgba(14, 20, 34, 1)";
    document.getElementById("product1").style.display = "none";
    document.getElementById("product2").style.display = "none";
    document.getElementById("product3").style.display = "none";
    document.getElementById("product4").style.display = "block";
}

function colorFunc1() {
    document.getElementById("dot-color1").style.border = "1px solid rgba(14, 20, 34, 1)";
    document.getElementById("dot-color2").style.border = "none";
    document.getElementById("dot-color3").style.border = "none";
}

function colorFunc2() {
    document.getElementById("dot-color2").style.border = "1px solid rgba(14, 20, 34, 1)";
    document.getElementById("dot-color1").style.border = "none";
    document.getElementById("dot-color3").style.border = "none";
}

function colorFunc3() {
    document.getElementById("dot-color3").style.border = "1px solid rgba(14, 20, 34, 1)";
    document.getElementById("dot-color2").style.border = "none";
    document.getElementById("dot-color1").style.border = "none";
}

function sizeFunc1() {
    document.getElementById("size1").style.border = "1px solid rgba(14, 20, 34, 1)";
    document.getElementById("size2").style.border = "1px solid rgba(230, 231, 232, 1)";
    document.getElementById("size3").style.border = "1px solid rgba(230, 231, 232, 1)";
    document.getElementById("size4").style.border = "1px solid rgba(230, 231, 232, 1)";
    document.getElementById("size5").style.border = "1px solid rgba(230, 231, 232, 1)";
}

function sizeFunc2() {
    document.getElementById("size2").style.border = "1px solid rgba(14, 20, 34, 1)";
    document.getElementById("size1").style.border = "1px solid rgba(230, 231, 232, 1)";
    document.getElementById("size3").style.border = "1px solid rgba(230, 231, 232, 1)";
    document.getElementById("size4").style.border = "1px solid rgba(230, 231, 232, 1)";
    document.getElementById("size5").style.border = "1px solid rgba(230, 231, 232, 1)";
}

function sizeFunc3() {
    document.getElementById("size3").style.border = "1px solid rgba(14, 20, 34, 1)";
    document.getElementById("size2").style.border = "1px solid rgba(230, 231, 232, 1)";
    document.getElementById("size1").style.border = "1px solid rgba(230, 231, 232, 1)";
    document.getElementById("size4").style.border = "1px solid rgba(230, 231, 232, 1)";
    document.getElementById("size5").style.border = "1px solid rgba(230, 231, 232, 1)";
}

function sizeFunc4() {
    document.getElementById("size4").style.border = "1px solid rgba(14, 20, 34, 1)";
    document.getElementById("size2").style.border = "1px solid rgba(230, 231, 232, 1)";
    document.getElementById("size3").style.border = "1px solid rgba(230, 231, 232, 1)";
    document.getElementById("size1").style.border = "1px solid rgba(230, 231, 232, 1)";
    document.getElementById("size5").style.border = "1px solid rgba(230, 231, 232, 1)";
}

function sizeFunc5() {
    document.getElementById("size5").style.border = "1px solid rgba(14, 20, 34, 1)";
    document.getElementById("size2").style.border = "1px solid rgba(230, 231, 232, 1)";
    document.getElementById("size3").style.border = "1px solid rgba(230, 231, 232, 1)";
    document.getElementById("size4").style.border = "1px solid rgba(230, 231, 232, 1)";
    document.getElementById("size1").style.border = "1px solid rgba(230, 231, 232, 1)";
}

let count = 1;

function increase() {
    count++;
    document.getElementById('number').innerText = count;
}

function decrease() {
    if (count > 0) {
        count--;
        document.getElementById('number').innerText = count;
    }
}
