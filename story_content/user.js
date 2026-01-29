function ExecuteScript(strId)
{
  switch (strId)
  {
      case "5sVp0puJnmz":
        Script1();
        break;
  }
}

function Script1()
{
  var audio = document.getElementById('bgSongku');
audio.src="bgmagica.mp3";
audio.load();
audio.play();
audio.volume=0.7;
}

