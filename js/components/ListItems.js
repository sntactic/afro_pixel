import { Component } from "./Component.js";
import { ImageItem } from "./ImageItem.js";

export class ListItems extends Component{
    constructor(props){
        super(props);
        this.items = props.images.map(image => new ImageItem(image));
    }

    template(){
        return `<div class="liste_produits"></div>`;
    }

    bindEvents(element){

    }

    mountChildren(element){
        this.items.forEach(item => this.mountChild(item, element));
    }
}