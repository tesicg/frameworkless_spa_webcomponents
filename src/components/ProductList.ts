import { ProductService } from '../services/ProductService'
import { ProductItem } from './ProductItem'
import productListHtml from './ProductList.html?raw'
import productListCss from './ProductList.css?raw'

const template = document.createElement('template')
template.innerHTML = `
  <style>${productListCss}</style>
  ${productListHtml}
`

export class ProductList extends HTMLElement {
    constructor() {
        super()
        this.attachShadow({ mode: 'open' })
        this.shadowRoot!.appendChild(template.content.cloneNode(true))
    }

    async connectedCallback() {
        const products = await ProductService.getProducts()
        this.render(products)
    }

    private render(products: any[]) {
        const grid = this.shadowRoot!.querySelector('.product-grid')!
        grid.innerHTML = '' // Clear loading message

        products.forEach((productData) => {
            const productItem = new ProductItem()
            productItem.product = productData
            grid.appendChild(productItem)
        })
    }
}
