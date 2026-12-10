import { Component } from "./Component.js";
import { ImageItem } from "./ImageItem.js";

export class PanierItems extends Component{
    constructor(props){
        super(props)
        this.state = { items: new Map() };
    }

    ajouter({ produit, quantite }) {
        const { items } = this.state;

        if (items.has(produit.id)) {
            items.get(produit.id).state.quantite += quantite;
        } else {
            const item = new ImageItem({ ...produit, dansPanier: true });
            item.state.quantite = quantite;
            items.set(produit.id, item);
        }

        this.update();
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
        element.addEventListener("quantite", () => this.update());
    }

    mountChildren(element){
        const liste = element.querySelector(".liste_produits");
        this.state.items.forEach(item => this.mountChild(item, liste));
    }
}