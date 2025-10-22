import type { Product } from '../types/Product'
import productItemHtml from './ProductItem.html?raw'
import productItemCss from './ProductItem.css?raw'

const template = document.createElement('template')
template.innerHTML = `
  <style>${productItemCss}</style>
  ${productItemHtml}
`

export class ProductItem extends HTMLElement {
    private _product: Product | null = null

    constructor() {
        super()
        this.attachShadow({ mode: 'open' })
        this.shadowRoot!.appendChild(template.content.cloneNode(true))
    }

    set product(value: Product) {
        this._product = value
        this.render()
    }

    get product(): Product {
        return this._product!
    }

    connectedCallback() {
        this.shadowRoot!.querySelector('button')!.addEventListener(
            'click',
            () => {
                if (this._product) {
                    // Dispatch a custom event that bubbles up the DOM tree
                    this.dispatchEvent(
                        new CustomEvent('add-to-cart', {
                            detail: this._product,
                            bubbles: true, // Allows the event to bubble up
                            composed: true, // Allows the event to cross shadow DOM boundaries
                        })
                    )
                }
            }
        )
    }

    private render() {
        if (!this._product) return

        this.shadowRoot!.querySelector('.product-emoji')!.textContent =
            this._product.emoji
        this.shadowRoot!.querySelector('.product-name')!.textContent =
            this._product.name
        this.shadowRoot!.querySelector(
            '.product-price'
        )!.textContent = `$${this._product.price.toFixed(2)}`
    }
}
