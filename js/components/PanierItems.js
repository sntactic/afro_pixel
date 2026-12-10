import { Component } from "./Component.js";
import { ImageItem } from "./ImageItem.js";

export class PanierItems extends Component{
    constructor(props){
        super(props)
        this.state = { items: new Map() };
    }

    majCountItems(){
        const count = [...this.state.items.values()]
                .reduce((s, i) => s + i.state.quantite, 0);
        this.element.dispatchEvent(new CustomEvent("majCountQuatite", {
            detail: { count },
            bubbles: true
        }));
    }

    ajouter({ produit, quantite }) {
        const { items } = this.state;

        if (items.has(produit.id)) {
            alert(` "${items.get(produit.id).props.nom}" est deja dans le panier`);
        } else {
            const item = new ImageItem({ ...produit, dansPanier: true });
            item.state.quantite = quantite;
            items.set(produit.id, item);
            this.majCountItems()
        }
        
        this.setState(this.state)
    }

    template(){
        const total = [...this.state.items.values()]
            .reduce((s, i) => s + i.props.prix * i.state.quantite, 0);

        return `
            <div>
                <h2>Panier : Total : ${total} CFA</h2>
                <div class="liste_produits"></div>
            </div>
        `;
    }

    bindEvents(element) {
        element.addEventListener("quantite", () => {
            this.update();
            this.majCountItems()
        });

        element.addEventListener("suprimerDuPanier", (e) => {
            this.state.items.delete(e.detail.itemId);
            this.setState(this.state)
            this.majCountItems()
        })
    }

    mountChildren(element){
        this.state.items.forEach(item => this.mountChild(item, element.querySelector(".liste_produits")));
    }
}