
var mail = document.querySelector(".box-button")
var slider3 = document.querySelector(".slider3")
var closeSlider3 = document.querySelector(".fa-xmark")
mail.onclick = function () {
    slider3.classList.add("active")
}
closeSlider3.addEventListener('click', function () {
    slider3.classList.remove('active')
})


// ------audio------------
var buttonSong = document.querySelector('.button')
var mySong = document.getElementById("song")
buttonSong.onclick = function () {
    if (mySong.paused) {
        mySong.play()
    }
}