const clickFront = document.querySelector(".click-front");
const front = document.querySelector(".front");
const middle = document.querySelector(".middle");
const inside = document.querySelector(".inside");

const featuredItems = Array.from(document.querySelectorAll(".featured-item"));
const featuredImgs = Array.from(document.querySelectorAll(".featured-img img"));
const mainImg = document.querySelector(".main-img");

front.addEventListener("click", () => {
  front.classList.add("disappear");
  setTimeout(() => {
    front.style.display = "none";
  }, 500);
});
middle.addEventListener("click", () => {
  middle.classList.add("disappear");
  setTimeout(() => {
    middle.style.display = "none";
  }, 500);
});

inside.addEventListener("click", () => {
  console.log("first");
  middle.classList.remove("disappear");
  middle.style.display = "block";
  front.classList.remove("disappear");
  front.style.display = "block";
});

featuredItems.forEach((item, index) => {
  item.addEventListener("click", () => {
    mainImg.style.display = "none";
    updateFeaturedItem(item, index);
  });
});

function updateFeaturedItem(clickedItem, clickedIndex) {
  featuredItems.forEach((item) => {
    item === clickedItem ? item.classList.add("current") : item.classList.remove("current");
  });
  featuredImgs.forEach((image, index) => {
    index === clickedIndex ? image.classList.add("featured") : image.classList.remove("featured");
  });
}
