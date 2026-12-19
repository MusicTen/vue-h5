<template>
  <div class="content">
    <AppHeader></AppHeader>
    <div v-if="!post">
      未找到该帖子
      <button @click="$router.replace('/circle')">返回圈子</button>
    </div>
    <div v-else-if="loading" class="skeleton">
      <!-- Displays if datas is not set.
        Options
        speed: Number - How many seconds between pulses of the loader.
        height / width: Number - size of the loader contents.
        primaryColor: String - The color of the elements.
        secondaryColor: String - The color of the pulser.
        animate: Boolean - Whether or not to display the pulser.
      -->
      <InstagramLoader :animate="false" />
    </div>
    <div v-else>
      <Acircle :data="[post]" :isDetail="true" />
    </div>
  </div>
</template>
<script>
import AppHeader from "@/components/common/Header";
import { follow, popular } from "@/assets/js/circle-posts";
import Acircle from "@/components/content/Acircle";
import { InstagramLoader } from "vue-content-loader"; // 骨架屏
export default {
  components: {
    AppHeader,
    Acircle,
    InstagramLoader
  },
  data() {
    return { loading: true }
  },
  computed: {
    post() {
      const { type, idx } = this.$route.query
      if (typeof idx !== 'string' || !/^\d+$/.test(idx)) return null
      if (type === 'popular') return popular[idx]
      if (type === 'follow') return follow[idx]
      return null
    }
  },
  mounted() {
    // 保留首次加载时的骨架屏演示
    setTimeout(() => {
      this.loading = false
    }, 700)
  }
}
</script>
<style lang="scss" scoped>
.content {
  padding-top: 100px;
}
</style>
