import pictures from "../pictures.json" with {type: "json"};
import { Image } from "./models/Image.js";
import { ListItems } from "./components/ListItems.js";
import { PanierItems } from "./components/PanierItems.js"

//bouton affichage du panier
const buton_panier = document.getElementById("logo")
const panier_div = document.querySelector(".panier")
buton_panier.addEventListener("click", ()=>{
    panier_div.classList.toggle("masquer")
});

//gestions du catalogue des images
const images = pictures.map(p => new Image(p))
const listItems = new ListItems({images})
listItems.mount(document.querySelector("#catalogue"))

//teste du panier
const panier = new PanierItems()
panier.mount(document.querySelector(".panier"))
document.addEventListener('ajouter', (e) => panier.ajouter(e.detail));

//mise a jour du comptes des items
document.addEventListener("majCountQuatite", (e)=>{
    document.querySelector("#count_items").innerHTML = e.detail.count;
})