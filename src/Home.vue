<template>
  <div class="wrapper">
    <!-- HEADER -->
    <div class="item header">wunoopy bento</div>

    <!-- MENU BUTTONS -->
    <div class="menuBOX">
      <div class="button" @click="goToMenu">快點餐吧!</div>
      <div class="button" @click="goToLogin">會員登入</div>
      <div class="button" @click="goToRegister">new register</div>
    </div>

    <!-- IMAGE SECTION -->
    <div class="item image">菜單</div>

    <!-- MENU LIST -->
    <div class="item main">
      <div class="main">
        <div class="menu menu1">
          <div class="BOXimage">
            <img src="/image/A1.jpg" class="img-fluid" alt="">
          </div>
          <a class="menutype">80元排骨便當</a>
        </div>
        <div class="menu menu2">
          <div class="BOXimage">
            <img src="/image/A2.jpg" class="img-fluid" alt="">
          </div>
          <a class="menutype">日式豬排</a>
        </div>
        <div class="menu menu3">
          <div class="BOXimage">
            <img src="/image/A3.jpg" class="img-fluid" alt="">
          </div>
          <a class="menutype">三寶便當</a>
        </div>
        <div class="menu menu4">
          <div class="BOXimage">
            <img src="/image/A4.jpg" class="img-fluid" alt="">
          </div>
          <a class="menutype">魚排飯</a>
        </div>
        <div class="menu menu5">
          <div class="BOXimage">
            <img src="/image/A5.jpg" class="img-fluid" alt="">
          </div>
          <a class="menutype">雞腿便當</a>
        </div>
      </div>
    </div>

    <!-- FOOTER -->
    <div class="footer">
      服務電話:0909302185 / LINE: wunoopy <br>
      地址:北市大安區復興南路一段390號2樓
    </div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'

const router = useRouter()

const goToRegister = () => router.push('/register')
const goToLogin = () => router.push('/login')
const goToMenu = () => router.push('/menu')
</script>

<style scoped>
/* langsung gabungkan CSS dari contoh kamu */
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

.wrapper {
  width: 60%;
  margin-left: auto;
  margin-right: auto;
}

.item {
  color: rgb(230, 38, 38);
  font-weight: lighter;
  font-family: fantasy;
  display: grid;
  place-items: center;
  font-size: 30px;
}

.header {
  width: 100%;
  height: 0px;
  margin: 0 auto;
  padding-bottom: 33.75%;
  position: relative;
  background-image: url(/image/TOP-PC.jpg);
  background-size: cover;
  background-position: center top;
  background-repeat: no-repeat;
  clear: both;
}

.button {
  width: 100%;
  background-color: orange;
  padding: 8px 10px;
  border-radius: 8px;
  border: none;
  font-size: 20px;
  justify-content: center;
  cursor: pointer;
  box-sizing: border-box;
  margin-bottom: 10px;
  margin-top: 10px;
  text-align: center;
}

.button:hover {
  background-color: yellowgreen;
}

.image {
  width: 100%;
  background-color: #df4a4a;
  height: auto;
  color: #ffffff;
  text-align: center;
  padding: 10px;
  font-size: 20px;
  border-radius: 8px;
}

.main {
  width: 100%;
  display: flex;
  justify-content: start;
  height: auto;
}

.menu {
  display: block;
  width: 20%;
  height: auto;
  margin: 5px;
  background-color: #df4a4a;
  text-align: center;
  padding: 10px;
}

.BOXimage {
  width: 100%;
  height: auto;
}

.img-fluid {
  max-width: 100%;
  height: auto;
}

.menutype {
  width: 100%;
  font-size: 21px;
  display: block;
  text-align: center;
}

.menuBOX {
  width: 100%;
  height: auto;
  display: inline-block;
  margin-bottom: 5px;
  margin-top: 5px;
  text-align: center;
}

.footer {
  width: 100%;
  height: 100px;
  background-color: #8f0505;
  display: flex;
  justify-content: center;
  align-items: center;
  color: #ffffff;
  text-align: center;
  font-size: 18px;
  line-height: 28px;
}
</style>