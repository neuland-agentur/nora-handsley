const root = "./img/landingPagePics/";
const timer = 2500;

let images = JSON.parse(document.getElementById("link").dataset.images);

let image1 = document.getElementById("image");
let link = document.getElementById("link");
let image2 = document.createElement("img");
link.appendChild(image2);
let n = Math.floor(Math.random() * images.length);
image1.classList = images[n].class;
image2.classList = images[(n + 1) % images.length].class;
image1.style.display = "none";
image2.style.display = "none";
let flag = true;
let imageIndex;

function preload1() {
  image1.classList = images[imageIndex].class;
  link.href = images[imageIndex].link;
  image2.style.display = "none";
  image1.style.display = "initial";
  console.log("1");
}
function preload2() {
  image2.classList = images[imageIndex].class;
  link.href = images[imageIndex].link;
  image1.style.display = "none";
  image2.style.display = "initial";
  console.log("2");
}

function setImage(noRecursion) {
  n++;
  imageIndex = n % images.length;
  if (flag) {
    image1.src = root + images[imageIndex].source;
    flag = false;
  } else {
    image2.src = root + images[imageIndex].source;
    flag = true;
  }
  if (!noRecursion) {
    setTimeout(setImage, timer);
  }
}
document.body.addEventListener("click", function () {
  setImage(true);
});
image1.addEventListener("load", preload1);
image2.addEventListener("load", preload2);
setImage();
