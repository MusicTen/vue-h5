<template>
  <div class="home">
    <AppHeader></AppHeader>
    <div class="scroll">
      <ul>
        <li v-for="(item, index) in nav" :class="{current: currentIdx == index}" :key="index" @click="switchNav(index)">{{ item }}</li>
      </ul>
    </div>
    <div class="swiper swiper-container swiper-container-autoheight">
      <div class="swiper-wrapper">
        <div class="swiper-slide" v-for="(item, index) in this.components" :key="index">
          <!-- <keep-alive> -->
            <component :is="item.component" :data="item.data"></component>
          <!-- </keep-alive> -->
        </div>
      </div>
    </div>
  </div>
</template>
<script>
import AppHeader from "@/components/common/Header";
import Follow from "@/components/content/Acircle";
import Popular from "@/components/content/Acircle";
import Photoset from "@/components/content/Photoset";
import Swiper from "swiper/bundle";
import { follow, popular } from "@/assets/js/circle-posts";

export default {
  components: {
    AppHeader,
    Follow,
    Popular,
    Photoset
  },
  data() {
    return {
      components: [
        {
          data: follow,
          component: 'Follow'
        },
        {
          data: popular,
          component: 'Popular'
        }, {
          data: [
            require("@/assets/img/car/accord1.jpg"),
            require("@/assets/img/car/accord2.jpg"),
            require("@/assets/img/car/accord3.jpg"),
            require("@/assets/img/car/accord4.jpg"),
            require("@/assets/img/car/accord5.jpg"),
            require("@/assets/img/car/accord6.jpg"),
            require("@/assets/img/car/accord7.jpg"),
            require("@/assets/img/car/accord8.jpg"),
            require("@/assets/img/car/accord9.jpg"),
            require("@/assets/img/car/accord10.jpg"),
            require("@/assets/img/car/accord11.jpg"),
            require("@/assets/img/car/accord12.jpg"),
          ],
          component: 'Photoset'
        }
      ],
      nav: ['关注', '热门', '发现'],
      currentIdx: 0,
      mySwiper: null
    };
  },
  mounted() {
    this.init()
  },
  methods: {
    init() {
      this.mySwiper = new Swiper(".swiper-container", {
        autoHeight: true //enable auto height
      })
      this.mySwiper.on('slideChange', () => {
        // 左右滑动时，更新currentIdx
        this.currentIdx = this.mySwiper.activeIndex
      })
    },
    switchNav(idx) {
      this.currentIdx = idx
      // 点击导航跳转响应内容
      this.mySwiper.slideTo(idx, 0, false)
    }
  }
}
</script>
<style lang="scss" scoped>
.home {
  padding-top: 100px;
}
.scroll {
  ul {
    width: 66%;
    height: 80px;
    display: flex;
    justify-content: space-around;
    margin: 0 auto;
    li {
      width: 20%;
      line-height: 80px;
      text-align: center;
      font-size: 32px;
    }
    .current {
      border-bottom: 4px solid rgb(238, 14, 14);
    }
  }
}
.skeleton {
  padding: 15px;
}
</style>