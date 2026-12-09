const cardsContainer = document.querySelector(".cards");
const adoptedCount = document.querySelector("#adopted-count");



const cats = [
  {
    name: "Billy", age: 3, isAdopted: false,
    picture: "https://placecats.com/300/300"
  },
  {
    name: "Lucky", age: 1, isAdopted: false,
    picture: "https://placecats.com/300/301"
  },
  {
    name: "Symba", age: 4, isAdopted: false,
    picture: "https://placecats.com/300/302"
  },
  {
    name: "Léo", age: 2, isAdopted: false,
    picture: "https://placecats.com/300/303"
  },
  {
    name: "Milo", age: 1, isAdopted: false,
    picture: "https://placecats.com/300/304"
  },
  {
    name: "Charly", age: 6, isAdopted: false,
    picture: "https://placecats.com/300/305"
  },
];

// Écris ton code sous cette ligne


console.log("---Etape 1---");

console.log(`${cats.length} chats à adopter`);

console.log("---Etape 2,3,4,5,7---");

console.log(adoptedCount);
console.log(cardsContainer);

updateAdoptedCount();

function createCard(cat) {
  const card = document.createElement("figure");
  card.classList.add("card");

  const cardImg = document.createElement("img");
  cardImg.classList.add("card-img");
  cardImg.src = cat.picture;
  cardImg.alt = cat.name;
  card.appendChild(cardImg);

  const cardBody = document.createElement("figcaption");
  cardBody.classList.add("card-body");
  card.appendChild(cardBody);

  const cardTitle = document.createElement("h2");
  cardTitle.classList.add("card-title");
  cardTitle.textContent = cat.name;
  cardBody.appendChild(cardTitle);

  const cardAge = document.createElement("p");
  cardAge.classList.add("card-age");
  const unit = cat.age > 1 ? "ans" : "an";
  cardAge.textContent = `${cat.age} ${unit}`;
  cardBody.appendChild(cardAge);

  const cardButton = document.createElement("button");
  cardButton.classList.add("card-button");
  cardButton.textContent = "Adopter";
  cardBody.appendChild(cardButton);

  cardButton.addEventListener("click", () => {
    cat.isAdopted = true;
    markAsAdopted(card, cardButton);
    updateAdoptedCount();
  })

  if(cat.isAdopted === true){
    markAsAdopted(card, cardButton);
  } 

  return card;
}



console.log("---Etape 6---");

// cats.forEach((cat) => {
//   cat = createCard(cat);
//   cardsContainer.appendChild(cat);
// });

renderCards(cats);


console.log("---Etape 8---");

function updateAdoptedCount() {
  let adoptedCats = cats.filter((cat) => cat.isAdopted);
  adoptedCount.textContent = adoptedCats.length > 1 ? `${adoptedCats.length} chats adoptés` : `${adoptedCats.length} chat adopté`;
}

console.log("---Etape 9---");

function markAsAdopted(card, cardButton){
  card.classList.add("adopted");
  cardButton.textContent = "Adopté ✓";
  cardButton.disabled = true;
}

console.log("---Etape 10---");

function renderCards(catList){
  cardsContainer.textContent = "";
  catList.forEach((cat) => {
  cat = createCard(cat);
  cardsContainer.appendChild(cat);
});
}


const filterAll = document.querySelector("#filter-all");
filterAll.addEventListener("click", () => {
  renderCards(cats);
  setActiveFilter(filterAll);
})

const filterKittens = document.querySelector("#filter-kittens");
filterKittens.addEventListener("click", () => {
  renderCards(cats.filter((cat) => cat.age < 2));
  setActiveFilter(filterKittens);
})

const filterAvailable = document.querySelector("#filter-available");
filterAvailable.addEventListener("click", () => {
 renderCards(cats.filter((cat) => !cat.isAdopted === true));
 setActiveFilter(filterAvailable);
})


function setActiveFilter(clickedButton) {
  const allFilters = document.querySelectorAll(".filter-button");
  allFilters.forEach((filter) => {
  filter.classList.remove("active");
  clickedButton.classList.add("active");
  })
}

