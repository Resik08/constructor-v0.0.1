<template>
  <main  class="container">
    <div style="margin-top: 50px" v-if="article && Object.keys(article).find(el => el === 'chunks')">
      <div v-for='(chunk, indexChunk) in article.chunks'>

        <start-chunk v-if="indexChunk === 0"
                     :is-mode-edit="false"
                     :date="article.date"
                     :variant-chunk="article.chunks[0].variant"
                     :image="article.image"
                     :title="article.title"
                     :description="article.description"/>


        <chunk-preview v-if="indexChunk > 0"
                       :is-mode-edit="false"
                        :chunk="chunk"/>


      </div>
    </div>

  </main>
</template>

<script>
import { mapGetters, mapActions } from "vuex";
import ChunkPreview from "~/components/constructor/chunk-preview.vue";
import StartChunk from "~/components/constructor/modules/tools/start-chunk.vue";

export default {
  name: "articleSlug",
  components: {StartChunk, ChunkPreview},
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
