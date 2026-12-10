
export class Component {
    #children = new Set(); // v2 : enfants montés

    constructor(props = {}) {
        this.props = props;
        this.state = {};
        this.element = null;
    }

    /* ───────── À redéfinir dans les sous-classes ───────── */

    template() {
        throw new Error(
            `${this.constructor.name} doit définir template()`
        );
    }

    bindEvents(element) {}

    /** Insère les sous-composants dans l'élément racine. */
    mountChildren(element) {} // v2

    /* ───────── Mécanique commune (ne pas redéfinir) ───────── */

    render() {
        const wrapper = document.createElement("template");
        wrapper.innerHTML = this.template().trim();

        if (wrapper.content.childElementCount !== 1) {
            throw new Error(
                `${this.constructor.name} : template() doit avoir un seul élément racine`
            );
        }

        const element = wrapper.content.firstElementChild;

        this.bindEvents(element);
        this.mountChildren(element); // v2

        this.element = element;
        return element;
    }

    mount(container) {
        container.appendChild(this.render());
    }

    update() {
        if (!this.element) return;

        const oldElement = this.element;
        oldElement.replaceWith(this.render());
    }

    setState(partial) {
        const changes = typeof partial === "function"
            ? partial(this.state)
            : partial;

        this.state = { ...this.state, ...changes };
        this.update();
    }

    /** Monte un enfant dans un conteneur (et le suit pour le démontage). */
    mountChild(child, container) { // v2
        this.#children.add(child);
        child.mount(container);
    }

    /** Retire définitivement un enfant. */
    unmountChild(child) { // v2
        this.#children.delete(child);
        child.unmount();
    }

    /** Retire le composant (et ses enfants) de la page. */
    unmount() { // v2
        this.#children.forEach(child => child.unmount());
        this.#children.clear();

        this.element?.remove();
        this.element = null;
    }
}
