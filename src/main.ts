import { AppShell } from './components/AppShell'
import { ProductItem } from './components/ProductItem'
import { ProductList } from './components/ProductList'
import { ShoppingCart } from './components/ShoppingCart'

// Define the custom elements
window.customElements.define('app-shell', AppShell)
window.customElements.define('product-item', ProductItem)
window.customElements.define('product-list', ProductList)
window.customElements.define('shopping-cart', ShoppingCart)
