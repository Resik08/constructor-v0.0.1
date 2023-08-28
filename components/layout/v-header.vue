<template>
  <header class="v-header ">
    <section class="container v-header__body">
      <h1 class="v-header__body-logo">My blog</h1>
      <div @click="toggleViewMode" class="v-header__body-btn" role="button">
        {{ $route.path !== '/' ? "К списку статей" : "Создать статью" }}
      </div>
    </section>
  </header>
</template>

<script>
export default {
  name: "v-header",
  data: () => ({
    isShow: false
  }),
  methods: {
    toggleViewMode() {
      this.$route.path !== '/' ? this.$router.push('/') : this.isShow = !this.isShow
    }
  }
}
</script>

<style scoped lang="scss">
.v-header {
  background: #f1e8e8;
  padding: 20px 0;
  position: sticky;
  top: 0;
  z-index: 10;

  &__body {
    display: flex;
    justify-content: space-between;
    align-items: center;

    &-logo {
      font-size: 40px;
      font-weight: 500;
    }

    &-btn {
      font-size: 14px;
      font-weight: 600;
      padding: 10px;
      border-radius: 12px;
      border: 1px solid;
      color: green;
      cursor: pointer;
      transition: 1.3s;

      &:hover {
        color: #0ea20e;
        transition: 1.3s;
      }

    }
  }


}
</style>
