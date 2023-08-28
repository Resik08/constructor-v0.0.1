<template>
  <main class="container">
    <div> {{ $route.params.articleSlug }}</div>

    <template v-if="article">

      <pre>article: {{ article }}</pre>

      <br>

      <nuxt-link to="/1">1</nuxt-link>
      <nuxt-link to="/2">2</nuxt-link>
      <nuxt-link to="/3">3</nuxt-link>

    </template>

  </main>
</template>

<script>
import { mapGetters, mapActions } from "vuex";

export default {
  name: "articleSlug",
  data: () => ({
    article: null
  }),
  mounted() {
    this.a_articleBySlug({slug: this.$route.params.articleSlug}).then((article) => {
      this.article = article
    })
  },
  methods: {
    ...mapActions({
      a_articleBySlug: 'articles/a_articleBySlug'
    }),
  }
}
</script>

<style scoped lang="scss">

</style>
