<template>
  <div class="content">
    <AppHeader :isShow="!1"></AppHeader>
    <div class="wrapper" ref="wrapper">
      <ul class="tab-list" ref="tabList">
        <li class="tab-item" v-for="item in navList" :key="item.id" @click="change(item)">
          <span class="tab-name" :class="{'active': currentTabIndex == item.id}">{{item.name}}</span>
        </li>
      </ul>
      <div class="add" @click="add">+</div>
    </div>
    <div class="router">
      <GoodsListRender :type="currentTabIndex"></GoodsListRender>
    </div>
    <transition name="fade">
      <EditPopup v-if="showPopup" @close="close"></EditPopup>
    </transition>
    <AppFooter :index="2"></AppFooter>
  </div>
</template>

<script>
import AppHeader from "@/components/common/Header";
import AppFooter from "@/components/common/Footer";
import EditPopup from "@/components/content/EditPopup";
import GoodsListRender from "@/components/content/BScroll/GoodsListRender";
import BScroll from "better-scroll";
export default {
  components: {
    AppHeader,
    AppFooter,
    EditPopup,
    GoodsListRender
  },
  data() {
    return {
      // navList: this.$store.state.CurrentNavList,
      showPopup: false
    };
  },
  computed: {
    // 由于 Vuex 的状态存储是响应式的，从 store 实例中读取状态最简单的方法就是在计算属性中返回某个状态
    currentTabIndex() {
      const id = Number(this.$route.params.type);
      return this.$store.state.NavList.some(item => item.id === id) ? id : 1;
    },
    navList() {
      return this.$store.state.CurrentNavList;
    }
  },
  watch: {
    currentTabIndex: {
      immediate: true,
      handler(id) {
        if (this.$route.name !== "news") return;
        // 直接打开已添加频道的链接时，恢复该频道
        if (!this.navList.some(item => item.id === id)) {
          this.$store.commit("add", id);
        }
        this.$nextTick(this.scrollToTab);
      }
    }
  },
  mounted() {
    // 动态计算
    let width = this.navList.length * 50;
    this.$refs.tabList.style.width = width + "px";
    this.$nextTick(() => {
      if (!this.scroll) {
        this.scroll = new BScroll(this.$refs.wrapper, {
          startX: 0,
          click: true,
          scrollX: true, // 横向滚动
          scrollY: false, // 忽略竖直方向的滚动
          eventPassthrough: "vertical"
        });
      }
      this.scrollToTab();
    });
  },
  updated() {
    // console.log(this.navList)
    // 数据更新后 重新计算导航栏宽度
    let width = this.navList.length * 50;
    this.$refs.tabList.style.width = width + "px";
  },
  methods: {
    change(item) {
      if (item.id !== this.currentTabIndex) {
        this.$router.push(`/news/${item.id}`);
      }
    },
    scrollToTab() {
      if (!this.scroll) return;
      this.scroll.refresh();
      const active = this.$refs.tabList.querySelector(".active");
      if (active) this.scroll.scrollToElement(active.parentNode, 0, true);
    },
    add() {
      this.showPopup = true;
    },
    close() {
      this.showPopup = false;
      if (this.navList.length && !this.navList.some(item => item.id === this.currentTabIndex)) {
        this.change(this.navList[0]);
      } else {
        this.scrollToTab();
      }
    }
  }
};
</script>

<style lang="scss" scoped>
.content {
  padding: 100px 0;
  .wrapper {
    // 用于横向滚动父盒子
    width: 100%;
    height: 80px;
    overflow: hidden;
    position: relative;
    box-sizing: border-box;
    border-bottom: 1px solid #f2f2f2;
    .tab-list {
      height: 80px;
      padding: 0 60px 0 40px;
      display: flex;
      .tab-item {
        width: 120px;
        line-height: 80px;
        .tab-name {
          display: block;
          position: relative;
          font-size: 30px;
          color: #666;
          &.active {
            transition: all 0.2s;
            transform: scale(1.04);
            color: #fc9153;
          }
        }
      }
    }
    .add {
      width: 80px;
      height: 80px;
      line-height: 80px;
      text-align: center;
      font-size: 50px;
      color: #999;
      background-color: rgba(255, 255, 255, 0.5);
      position: absolute;
      right: 0;
      top: 0;
    }
  }
  .router {
    width: 100%;
    height: calc(100vh - 280px);
    position: relative;
  }
}
.fade-enter-active,
.fade-leave-active {
  transition: all 1s;
}
.fade-enter, .fade-leave-to /* .fade-leave-active below version 2.1.8 */ {
  opacity: 0;
  transform: translateY(500px);
}
</style>