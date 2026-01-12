const display = document.querySelector("#display");
const buttons =document.querySelectorAll("button");

  /* varibale buttons para poder recorrer todos los botones que ttenga atravez de un forEach */
buttons.forEach((item)=>{/*la funcion de la flecha es para identificar el boton y sacar la infromacion con el item se puede identificar cual es cual */
        item.onclick=()=>{
           if(item.id=="clear"){
            display.innerText ="";
        }else if(item.id == "backspace") {
            let string = display.innerText.toString();
            display.innerText = string.substr(0,string.length - 1);
        }else if (display.innerText != "" && item.id == "equal") {
            display.innerText = eval(display.innerText);
        }else if (display.innerText == "" && item.id == "equal") {
            display.innerText= "Null";
            setTimeout(() => (display.innerText = ""), 2000);
        }else{
                display.innerText += item.id;
            }
        };
 });
 const themeToggleBtn =document.querySelector(".theme-toggler");
 const calculator =document.querySelector(".calculator")
 const toggleIcon =document.querySelector("toggler-icon");
 let isDark=true;
  themeToggleBtn.onclick=()=>{
    calculator.classList.toggle("dark")
    themeToggleBtn.classList.toggle("active")
 }