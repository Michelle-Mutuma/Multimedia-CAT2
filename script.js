const video = document.getElementById("video");
const button = document.getElementById("toggleButton");

button.addEventListener("click", function(){

    if(video.style.display === "none"){

        video.style.display = "block";
        video.play();

    }
    else{

        video.style.display = "none";
        video.pause();

    }

});