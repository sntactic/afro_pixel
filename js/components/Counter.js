// js/components/Counter.js
import { Component } from '../core/Component.js';

export class Counter extends Component {
    constructor(props) {
        super(props);
        this.state = { count: props.initial ?? 0 };
    }

    template() {
        return `
            <div class="counter">
                <button type="button" data-action="decrement">−</button>
                <output class="counter__value">${this.state.count}</output>
                <button type="button" data-action="increment">+</button>
            </div>
        `;
    }

    bindEvents(element) {
        element.querySelector('[data-action="increment"]').addEventListener('click', () => {
            this.setState(({ count }) => ({ count: count + 1 }));
        });

        element.querySelector('[data-action="decrement"]').addEventListener('click', () => {
            this.setState(({ count }) => ({ count: count - 1 }));
        });
    }
}