<template>
  <div class="menu-container">
    <header class="menu-header">
      <h1>🍱 Wunoopy Bento</h1>
      <p>Price List</p>
    </header>

    <main class="price">
      <div 
        class="menu-item" 
        v-for="(item, index) in menus" 
        :key="index"
      >
        <div :class="item.className">
          <img :src="item.image" class="img-fluid" :alt="item.name" />
        </div>
        <a class="menutype">{{ item.name }} {{ item.price }}元</a>
      </div>
    </main>
  </div>
</template>

<script setup lang="ts">
import { ref } from "vue";

interface MenuItem {
  name: string;
  price: number;
  image: string;
  className: string;
}

const menus = ref<MenuItem[]>([
  {
    name: "雞腿便當",
    price: 130,
    image: "image/A5.jpg",
    className: "menu130"
  },
  {
    name: "排骨便當",
    price: 80,
    image: "image/A1.jpg",
    className: "menu80"
  },
  {
    name: "三寶飯便當",
    price: 150,
    image: "image/A3.jpg",
    className: "menu150"
  },
  {
    name: "魚排飯便當",
    price: 100,
    image: "image/A4.jpg",
    className: "menu100"
  },
  {
    name: "日式豬排便當",
    price: 170,
    image: "image/A2.jpg",
    className: "menu170"
  }
]);
</script>

<style scoped>
.menu-container {
  padding: 20px;
  text-align: center;
}

.menu-header {
  margin-bottom: 20px;
}

.price {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 20px;
}

.menu-item {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.img-fluid {
  width: 180px;
  height: auto;
  border-radius: 10px;
  box-shadow: 2px 2px 8px rgba(0,0,0,0.15);
}

.menutype {
  margin-top: 8px;
  font-size: 16px;
  font-weight: bold;
  color: #333;
  text-decoration: none;
}
</style>
























<!-- <template>
  <div class="menu">
    <h2>Menu</h2>
    <p>Menu list will be open in here.</p>
  </div>
</template>

<script setup>
</script> -->


<!-- <template>
  <div class="menu-container">
    <header class="menu-header">
      <h1>🍱 Wunoopy Bento</h1>
      <p>Pilih menu favoritmu!</p>
    </header>

    <main class="menu-list">
      <div class="menu-item" v-for="(item, index) in menus" :key="index">
        <img :src="item.image" :alt="item.name" class="menu-image" />
        <h2>{{ item.name }}</h2>
        <p>{{ item.desc }}</p>
        <button @click="addToCart(item)">Tambah ke Keranjang</button>
      </div>
    </main>
  </div>
</template>

<script setup lang="ts">
import { ref } from "vue";

interface MenuItem {
  name: string;
  desc: string;
  image: string;
}

const menus = ref<MenuItem[]>([
  {
    name: "Chicken Bento",
    desc: "Bento ayam goreng lengkap dengan nasi dan sayuran.",
    image: "https://via.placeholder.com/150"
  },
  {
    name: "Salmon Bento",
    desc: "Bento salmon panggang dengan saus spesial.",
    image: "https://via.placeholder.com/150"
  },
  {
    name: "Vegetarian Bento",
    desc: "Pilihan sehat untuk kamu yang vegetarian.",
    image: "https://via.placeholder.com/150"
  }
]);

const addToCart = (item: MenuItem) => {
  alert(`${item.name} ditambahkan ke keranjang!`);
};
</script>

<style scoped>
.menu-container {
  padding: 20px;
  text-align: center;
}

.menu-header {
  margin-bottom: 20px;
}

.menu-list {
  display: flex;
  justify-content: center;
  gap: 20px;
  flex-wrap: wrap;
}

.menu-item {
  width: 200px;
  padding: 15px;
  border: 1px solid #ddd;
  border-radius: 12px;
  box-shadow: 2px 2px 8px rgba(0,0,0,0.1);
}

.menu-image {
  width: 100%;
  border-radius: 8px;
}

button {
  margin-top: 10px;
  background-color: orange;
  color: white;
  padding: 6px 12px;
  border: none;
  border-radius: 8px;
  cursor: pointer;
}

button:hover {
  background-color: darkorange;
}
</style> -->