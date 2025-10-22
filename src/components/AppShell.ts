import appShellHtml from './AppShell.html?raw'
import appShellCss from './AppShell.css?raw'

const template = document.createElement('template')
template.innerHTML = `
  <style>${appShellCss}</style>
  ${appShellHtml}
`

export class AppShell extends HTMLElement {
    private currentView: 'products' | 'cart' = 'products'

    constructor() {
        super()
        this.attachShadow({ mode: 'open' })
        this.shadowRoot!.appendChild(template.content.cloneNode(true))

        this.shadowRoot!.querySelector('nav')!.addEventListener(
            'click',
            (e) => {
                const target = e.target as HTMLElement
                if (target.matches('button')) {
                    const view = target.dataset.view as 'products' | 'cart'
                    if (view) {
                        this.setView(view)
                    }
                }
            }
        )
    }

    connectedCallback() {
        window.addEventListener('cart-updated', this.updateCartBadge)
    }

    disconnectedCallback() {
        window.removeEventListener('cart-updated', this.updateCartBadge)
    }

    private updateCartBadge = (event: Event) => {
        // Assert that the event is a CustomEvent to access its 'detail' property
        const customEvent = event as CustomEvent<{ totalQuantity: number }>
        const { totalQuantity } = customEvent.detail
        const cartButton = this.shadowRoot!.querySelector(
            'button[data-view="cart"]'
        )
        if (cartButton) {
            const text =
                totalQuantity > 0
                    ? `Shopping Cart (${totalQuantity})`
                    : 'Shopping Cart'
            cartButton.textContent = text
        }
    }

    private setView(view: 'products' | 'cart') {
        this.currentView = view

        // Update nav buttons
        this.shadowRoot!.querySelectorAll('nav button').forEach((button) => {
            button.classList.toggle(
                'active',
                button.getAttribute('data-view') === this.currentView
            )
        })

        // Update content visibility by toggling class on slotted elements
        this.querySelectorAll('[slot-view]').forEach((el) => {
            el.classList.toggle(
                'active',
                el.getAttribute('slot-view') === this.currentView
            )
        })
    }
}
