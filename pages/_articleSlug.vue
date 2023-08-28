<template>
  <main class="container">
    <div> {{ $route.params.articleSlug }}</div>
  </main>
</template>

<script>
export default {
  name: "articleSlug",
  props: {
    articles: Array,
  },
}
</script>

<style scoped lang="scss">

</style>
