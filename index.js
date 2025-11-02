const display = document.getElementById("screen")
function appendtodisplay(input){
    display.value+=input
}
function clearDisplay(){
    display.value=""
}
function backspace() {
    display.value = display.value.slice(0, -1)
}
function equal(){
    try {
        display.value=eval(display.value)
    }
    catch(error){
        display.value="Error!"
    }

    }


