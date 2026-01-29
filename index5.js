var lessThan = document.querySelector(".fa-less-than")
var image = document.querySelector(".slide")
var greaterThan = document.querySelector(".fa-greater-than")
lessThan.style.visibility = "hidden"
var distance = 0
var click = 0
lessThan.addEventListener("click", function () {
    click = click -1
    distance = distance + 100
    image.style.transform = `translateX(${distance}px)`
    image.style.transition = "transform 0.5s ease-in"
    if (click == 0){
         lessThan.style.visibility = "hidden"
    }else if(click <= 2){
        greaterThan.style.visibility = "visible" 
    }
    else {
      lessThan.style.visibility = "visible"  
    }
})
var distance = 0
greaterThan.addEventListener("click", function () {
    click = click +1
    distance = distance - 100
    image.style.transform = `translateX(${distance}px)`
    image.style.transition = "transform 0.5s ease-in"
    lessThan.style.visibility = "visible"
    if (click >2) {
        greaterThan.style.visibility = "hidden"
    }
    else{
        greaterThan.style.visibility = "visible"
    }
})
