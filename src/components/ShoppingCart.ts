import type { Product } from '../types/Product'
import shoppingCartHtml from './ShoppingCart.html?raw'
import shoppingCartCss from './ShoppingCart.css?raw'

interface CartItem {
    product: Product
    quantity: number
}

const template = document.createElement('template')
template.innerHTML = `
  <style>${shoppingCartCss}</style>
  ${shoppingCartHtml}
`

export class ShoppingCart extends HTMLElement {
    private items: CartItem[] = []

    constructor() {
        super()
        this.attachShadow({ mode: 'open' })
        this.shadowRoot!.appendChild(template.content.cloneNode(true))

        this.shadowRoot!.querySelector('#cart-content')!.addEventListener(
            'click',
            (event) => {
                const target = event.target as HTMLElement
                if (target.classList.contains('remove-btn')) {
                    const productId = Number(target.dataset.productId)
                    this.handleRemoveItem(productId)
                }
            }
        )

        this.shadowRoot!.querySelector('#clear-cart-btn')!.addEventListener(
            'click',
            () => this.handleClearCart()
        )
    }

    // Listen for the custom event on the window
    connectedCallback() {
        window.addEventListener(
            'add-to-cart',
            this.handleAddToCart as EventListener
        )
    }

    disconnectedCallback() {
        window.removeEventListener(
            'add-to-cart',
            this.handleAddToCart as EventListener
        )
    }

    private handleAddToCart = (event: CustomEvent<Product>) => {
        const productToAdd = event.detail
        const existingItem = this.items.find(
            (item) => item.product.id === productToAdd.id
        )

        if (existingItem) {
            existingItem.quantity++
        } else {
            this.items.push({ product: productToAdd, quantity: 1 })
        }
        this.render()
    }

    private handleRemoveItem = (productId: number) => {
        const itemIndex = this.items.findIndex(
            (item) => item.product.id === productId
        )

        if (itemIndex > -1) {
            const item = this.items[itemIndex]
            if (item.quantity > 1) {
                item.quantity--
            } else {
                this.items.splice(itemIndex, 1)
            }
            this.render()
        }
    }

    private handleClearCart() {
        this.items = []
        this.render()
    }

    private render() {
        const cartContent = this.shadowRoot!.querySelector('#cart-content')!
        const totalEl = this.shadowRoot!.querySelector('.total')!
        const clearCartBtn = this.shadowRoot!.querySelector('#clear-cart-btn')!

        if (this.items.length === 0) {
            this.dispatchCartUpdate(0)
            clearCartBtn.classList.add('hidden')
            cartContent.innerHTML = `<p class="empty-cart">Your cart is empty.</p>`
            totalEl.textContent = 'Total: $0.00'
            return
        }

        const list = document.createElement('ul')
        this.items.forEach((cartItem) => {
            const listItem = document.createElement('li')
            listItem.innerHTML = `
        <div class="item-details"> 
          <button class="remove-btn" data-product-id="${
              cartItem.product.id
          }">✕</button>
          <span>${cartItem.product.name} (x${cartItem.quantity})</span>
        </div>
        <span>$${(cartItem.product.price * cartItem.quantity).toFixed(2)}</span>
      `
            list.appendChild(listItem)
        })

        cartContent.innerHTML = ''
        cartContent.appendChild(list)
        clearCartBtn.classList.remove('hidden')

        const total = this.items.reduce(
            (sum, item) => sum + item.product.price * item.quantity,
            0
        )
        totalEl.textContent = `Total: $${total.toFixed(2)}`

        const totalQuantity = this.items.reduce(
            (sum, item) => sum + item.quantity,
            0
        )
        this.dispatchCartUpdate(totalQuantity)
    }

    private dispatchCartUpdate(totalQuantity: number) {
        const event = new CustomEvent('cart-updated', {
            bubbles: true,
            composed: true,
            detail: { totalQuantity },
        })
        window.dispatchEvent(event)
    }
}
