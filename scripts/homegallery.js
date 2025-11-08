const homeGallery = document.querySelector("#home-page__gallery");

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
      `<figure class="home-page__figure"><img src="images/${nom}"/></figure>`
  )
  .join("");
console.log(imgArr);

homeGallery.innerHTML = imgArr;
