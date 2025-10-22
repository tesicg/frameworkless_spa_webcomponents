import type { Product } from '../types/Product'

// Mock data - in a real app, this would be an API call.
const products: Product[] = [
    {
        id: 1,
        name: 'Eco-friendly Water Bottle',
        price: 15.0,
        emoji: '💧',
    },
    {
        id: 2,
        name: 'Recycled-Material Notebook',
        price: 8.5,
        emoji: '📓',
    },
    {
        id: 3,
        name: 'Solar-Powered Charger',
        price: 25.99,
        emoji: '☀️',
    },
    {
        id: 4,
        name: 'Bamboo Toothbrush Set',
        price: 5.0,
        emoji: '🎍',
    },
]

export class ProductService {
    static async getProducts(): Promise<Product[]> {
        // Simulate network delay
        return new Promise((resolve) => {
            setTimeout(() => {
                resolve(products)
            }, 500)
        })
    }
}
