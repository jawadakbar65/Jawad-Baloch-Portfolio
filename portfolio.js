    const text = "Frontend Developer";
    let index = 0;

    function typingEffect() {
      document.getElementById("typing").innerHTML += text.charAt(index);
      index++;

      if (index < text.length) {
        setTimeout(typingEffect, 100);
      }
    }

    typingEffect();