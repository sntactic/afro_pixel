export class Component {
    constructor(props = {}) {
        this.props = props;
        this.state = {};
        this.element = null; // l'élément DOM racine du composant
    }

    /* ───────── À redéfinir dans les sous-classes ───────── */

    /** Retourne le HTML du composant (un seul élément racine). */
    template() {
        throw new Error(`${this.constructor.name} doit définir template()`);
    }

    /** Attache les écouteurs sur l'élément racine. */
    bindEvents(element) {}

    /* ───────── Mécanique commune (ne pas redéfinir) ───────── */

    /** Construit un nouvel élément DOM à partir de template(). */
    render() {
        const wrapper = document.createElement('template');
        wrapper.innerHTML = this.template().trim();

        if (wrapper.content.childElementCount !== 1) {
            throw new Error(`${this.constructor.name} : template() doit avoir un seul élément racine`);
        }

        this.element = wrapper.content.firstElementChild;
        this.bindEvents(this.element);
        return this.element;
    }

    /** Insère le composant dans un conteneur de la page. */
    mount(container) {
        container.appendChild(this.render());
    }

    /** Redessine le composant à sa place actuelle dans la page. */
    update() {
        if (!this.element) return;
        const oldElement = this.element;
        oldElement.replaceWith(this.render());
    }

    /** Modifie l'état puis redessine. Accepte un objet ou une fonction. */
    setState(partial) {
        const changes = typeof partial === 'function' ? partial(this.state) : partial;
        this.state = { ...this.state, ...changes };
        this.update();
    }
}