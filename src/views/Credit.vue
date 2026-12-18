<template>
  <div class="home">
    <AppHeader></AppHeader>
    <Guage></Guage>
    <Radar></Radar>
  </div>
</template>
<script>
import AppHeader from "@/components/common/Header";
import Guage from "@/components/content/Guage";
import Radar from "@/components/content/Radar";

export default {
  components: {
    AppHeader,
    Guage,
    Radar
  },
  data() {
    return {};
  }
};
</script>
<style lang="scss" scoped>
.home {
  padding-top: 100px;
}
</style>