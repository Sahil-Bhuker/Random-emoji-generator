const container = document.querySelector(".container");
const btn = document.querySelector("button");

const emoji = [
    "😀","😂","😍","🤯","🥶",
    "😎","🤡","👻","💀","🔥",
    "🫨","🥳","😡","🤖","👽"
];


const emojiBox = document.createElement("div");
emojiBox.classList.add("color-container");
container.appendChild(emojiBox);


btn.addEventListener("click", () => {

    const randomIndex = Math.floor(Math.random() * emoji.length);
    emojiBox.innerText = emoji[randomIndex];

});
