// making the submit button glow 

document.addEventListener("DOMContentLoaded", () => {
    const glowingButton = document.getElementById("glowing-button");
  
    
    glowingButton.addEventListener("mouseover", () => {
      glowingButton.style.boxShadow = "0 0 15px 5px rgba(106, 241, 251, 0.58)";
    });
  
    
    glowingButton.addEventListener("mouseout", () => {
      glowingButton.style.boxShadow = "none";
    });
  
    
    glowingButton.addEventListener("focus", () => {
      glowingButton.style.boxShadow = "0 0 15px 5px rgba(106, 241, 251, 0.58)";
    });
  
    
    glowingButton.addEventListener("blur", () => {
      glowingButton.style.boxShadow = "none";
    });
  });
  
  // here i am animation for the text signup
  document.addEventListener("DOMContentLoaded", () => {
    const signupHeader = document.getElementById("signup-header");
    const text = "SIGN UP"; 
    let index = 0;
  
    function typeEffect() {
      if (index < text.length) {
        signupHeader.textContent += text.charAt(index);
        index++;
        setTimeout(typeEffect, 600);
      }
    }
  
    signupHeader.textContent = ""; 
    typeEffect(); 
  });
  