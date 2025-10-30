function openNav() {
    document.getElementById("mySidenav").style.width = "250px";
}

function closeNav() {
    document.getElementById("mySidenav").style.width = "0";
}

window.addEventListener('scroll', function() {
    const box = document.querySelector('.sidenav');
    if (window.scrollY > 5) {
        box.style.transform = 'translateY(-36px)'; /* Divni 4px tepaga siljitish */
    } else {
        box.style.transform = 'translateY(0px)'; /* Divni asl holatiga qaytarish */
    }
});
