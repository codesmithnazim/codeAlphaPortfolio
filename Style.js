let currentIndex = 1
let allCards = document.querySelector(".cards-container").childElementCount;
console.log("the total amount of cards", allCards)

document.querySelector(".left").addEventListener("click", () => {
    // document.querySelector(".cards").scrollLeft -= 300;
    console.log("The left arrow is clicked successfully")
    if (currentIndex >= 1) {
        // Implement left arrow functionality
        currentIndex--;
        leftArrow();

    }

})

document.querySelector(".right").addEventListener("click", () => {
    console.log("The right arrow is clicked successfully")
    if (currentIndex <= allCards - 1) {
        // Implement right arrow functionality
        currentIndex++;
        rightArrow();
    }
})




function leftArrow() {
    let cardsContainer = document.querySelector(".cards-container");
    console.log("the current index is", currentIndex - 1)
    var widthOfOnecard = (document.querySelector(".cards").offsetWidth)
    let mobileQuery = window.matchMedia('(min-width: 350px) and (max-width: 470px)');
    if (mobileQuery.matches) {
        let visiblWidth = document.querySelector(".card1").offsetWidth
        var howMuch = (visiblWidth+29.6) * (currentIndex - 1)
        console.log("the amount to scroll is", howMuch)
        cardsContainer.style.transform = `translateX(-${howMuch}px)`
    }
    // console.log("the width of one card =", widthOfOnecard)
    // let updateCurrentIndex=4-currentIndex


    else {
        let visiblWidth = document.querySelector(".recent-work").offsetWidth
        var howMuch = (visiblWidth / 2) * (currentIndex - 1)
        // var howMuch =(849.112 / 2)* updateCurrentIndex
        console.log("the amount to scroll is", howMuch)
        cardsContainer.style.transform = `translateX(-${howMuch}px)`

    }
}




function rightArrow() {
    let cardsContainer = document.querySelector(".cards-container");
    console.log("the current index is", currentIndex + 1)
    var widthOfOnecard = (document.querySelector(".cards").offsetWidth)
    // console.log("the width of one card =", widthOfOnecard)
    let mobileQuery = window.matchMedia('(min-width: 350px) and (max-width: 470px)');
    if (mobileQuery.matches) {
        let visiblWidth = document.querySelector(".card1").offsetWidth
        var howMuch = (visiblWidth+29.6) * (currentIndex - 1)
        console.log("the amount to scroll is", howMuch)
        cardsContainer.style.transform = `translateX(-${howMuch}px)`
    }

    else {

        let visiblWidth = document.querySelector(".recent-work").offsetWidth
        var howMuch = (visiblWidth / 2) * (currentIndex - 1)
        console.log("the amount to scroll is", howMuch)
        //  cardsContainer.scrollLeft = howMuch;
        cardsContainer.style.transform = `translateX(-${howMuch}px)`
    }
}

