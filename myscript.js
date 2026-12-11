var isChanged = false;
var isMuted = false;

function ChangeImg() {
  if (isChanged === false) {
    document.getElementById("one").src = "Image/opo.jpg";
    document.getElementById("two").src = "Image/Scraps.png";
    document.getElementById("three").src = "Image/WATSNEXT.jpg";
    document.getElementById("four").src = "Image/areyouevenlistening.jpg";

    document.getElementById("videoOne").style.display = "none";
    document.getElementById("videoTwo").style.display = "block";

    isChanged = true;
  } else {
    document.getElementById("four").src = "Image/Bastard.jpg";
    document.getElementById("two").src = "Image/Virgilio.jpg";
    document.getElementById("three").src = "Image/SIX.jpg";
    document.getElementById("one").src = "Image/TooEarly.jpg";

    document.getElementById("videoOne").style.display = "block";
    document.getElementById("videoTwo").style.display = "none";

    isChanged = false;
  }
}

function MuteSound() {
  isMuted = !isMuted;

  document.querySelectorAll("audio").forEach((sound) => {
    sound.muted = isMuted;
  });
}

function DanceImage() {
  let character = document.querySelector(".icon");

  character.animate(
    [
      { transform: "translateX(0px) rotate(0deg)" },
      { transform: "translateX(-20px) rotate(-10deg)" },
      { transform: "translateX(20px) rotate(10deg)" },
      { transform: "translateX(-20px) rotate(-10deg)" },
      { transform: "translateX(0px) rotate(0deg)" },
    ],
    {
      duration: 500,
      iterations: 1,
    }
  );
}

//https://www.w3schools.com/jsref/met_audio_play.asp -link for audio help

function PlaySound2() {
  document.getElementById("select").play();
  console.log(select);
}

function PlaySound() {
  if (isChanged === false) {
    document.getElementById("oui1").play();
  } else {
    document.getElementById("breathe").play();
  }
}

function PlayAnt() {
  if (isChanged === false) {
    document.getElementById("anto").play();
  } else {
    document.getElementById("allthat").play();
  }
}

function PlayEt() {
  if (isChanged === false) {
    document.getElementById("ett").play();
  } else {
    document.getElementById("listen").play();
  }
}

function PlaySaint() {
  if (isChanged === false) {
    document.getElementById("saint").play();
  } else {
    document.getElementById("har").play();
  }
}

// sets audios back to start sweet and no overlap
const audios = document.querySelectorAll("audio");

audios.forEach((audio) => {
  audio.addEventListener("play", () => {
    audios.forEach((other) => {
      if (other !== audio) {
        other.pause();
        other.currentTime = 0;
      }
    });
  });
});
