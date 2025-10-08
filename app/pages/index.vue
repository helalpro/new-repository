<script setup lang="ts">
interface Product {
  id: number
  title: string
  price: number
}

const products = useState<Product[]>('products', () => [])

// Load initial data
function loadProducts() {
  products.value = [
    { id: 1, title: 'Laptop', price: 1200 },
    { id: 2, title: 'Phone', price: 800 }
  ]
}

// Add new product
function addProduct(newProduct: Product) {
  products.value.push(newProduct)
}




// Get total price


</script>

<template>
  <div class="p-6">
    <h2 class="text-xl font-bold mb-4">Product List</h2>

    <ul class="space-y-2">
      <li
        v-for="p in products"
        :key="p.id"
        class="p-3 border rounded-md flex justify-between"
      >
        <span>{{ p.title }} - ${{ p.price }}</span>
        <div class="space-x-2">
          <button
            @click="removeProduct(p.id)"
            class="px-2 py-1 bg-red-500 text-white rounded"
          >
            Delete
          </button>
          <button
            @click="updateProduct(p.id, { price: p.price + 100 })"
            class="px-2 py-1 bg-yellow-500 text-white rounded"
          >
            +100
          </button>
        </div>
      </li>
    </ul>

    <div class="mt-4">
      <p><strong>Total Price:</strong> ${{ totalPrice }}</p>
    </div>

    <div class="mt-4">
      <h3 class="font-bold">Expensive Products (Price > 1000)</h3>
      <ul>
        <li v-for="p in expensiveProducts" :key="p.id">
          {{ p.title }} - ${{ p.price }}
        </li>
      </ul>
    </div>

    <div class="mt-6 space-x-2">
      <button
        @click="loadProducts"
        class="px-4 py-2 bg-blue-600 text-white rounded"
      >
        Load Products
      </button>
      <button
        @click="addProduct({ id: Date.now(), title: 'Tablet', price: 600 })"
        class="px-4 py-2 bg-green-600 text-white rounded"
      >
        Add Tablet
      </button>
    </div>
  </div>
</template>
