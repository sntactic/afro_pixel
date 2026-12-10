import { Component } from "./Component.js";

export class ImageItem extends Component{
    constructor(props) {
        super(props);
        this.state = {quantite : props.quantite ?? 1}
    }

    template(){
        return `
            <div class="shape_carte_produit">
                <img class="image_produit" src="${this.props.url}">
                <div>${this.props.nom}</div>
                <div>${this.props.prix} CFA</div>
                <div class="div_actions">
                    <button data-action="incremente">+</button>
                    <span>${this.state.quantite}</span>
                    <button data-action="decremente">-</button>
                </div>
                <button class="ajouter_panier">Ajouter Au Panier</button>
            </div>
        `
    }

    bindEvents(element){
        const changer = (delta) => {
            if (this.state.quantite + delta < 1) {
                if (confirm("Retirer cet article du panier ?")) {
                    element.dispatchEvent(new CustomEvent('suprimerDuPanier', {
                        detail: { itemId: this.props.id },
                        bubbles: true
                    }));
                }
            }
            else{
                this.setState(({ quantite }) => ({ quantite: quantite + delta }));
                this.element.dispatchEvent(new CustomEvent('quantite', { bubbles: true }));
            }
            
        };

        element.querySelector('[data-action="incremente"]').addEventListener('click', () => changer(1));
        element.querySelector('[data-action="decremente"]').addEventListener('click', () => changer(-1));

        element.querySelector('.ajouter_panier')?.addEventListener('click', () => {
            element.dispatchEvent(new CustomEvent('ajouter', {
                detail: { produit: this.props, quantite: this.state.quantite },
                bubbles: true
            }));
        });
    }
}