const homeGallery = document.querySelector("#home-gallery");

const homeImgs = [
  "bg-home-1.jpg",
  "gal-john.jpg",
  "gal-letitbe.jpg",
  "gal-alison.jpg",
  "gal-dimitra.jpg",
  "gal-jen.jpg",
  "gal-murph.jpg",
  "gal-sweden.jpg",
  "gal-mys.jpg",
];

const imgArr = homeImgs
  .map(
    (nom) =>
      `<figure class="home-gallery__figure"><img src="images/${nom}"/></figure>`
  )
  .join("");
console.log(imgArr);

homeGallery.innerHTML = imgArr;
