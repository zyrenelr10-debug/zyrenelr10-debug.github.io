const message = `I like you.\nnot just in the casual way people say it, but in the quiet, constant kind of way.\n\nI like the way you make things feel lighter, the way your presence brings calm even without trying.\n\nI like the little things — how you talk, how you think, how you simply exist.\n\nAnyway, It’s not something loud or rushed, it’s just there, steady and real. I like you, and that’s something I don’t want to hide.`;

function showLetter() {
  document.getElementById("introText").style.opacity = 0;
  document.querySelector(".btn").style.display = "none";

  setTimeout(() => {
    const letterBox = document.getElementById("letterBox");
    const typedText = document.getElementById("typedText");
    letterBox.style.display = "block";
    let i = 0;

    function typeWriter() {
      if (i < message.length) {
        typedText.innerHTML += message.charAt(i);
        i++;
        setTimeout(typeWriter, 30);
      }
    }

    typeWriter();
  }, 600);
}