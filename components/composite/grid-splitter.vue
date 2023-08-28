<template>
  <section class="grid-splitter">
    <section class="grid-splitter-area">
      <component v-for="(article, index) in featuredArticles"
                 :key="article.id"
                 :article="article"
                 :style="{ 'grid-area': 'id' + index }"
                 :is="index === 0 ? 'fresh-article' : 'mini-content-card'"/>
    </section>

    <section class="grid-splitter-grid">
      <content-card v-for="article in otherArticles"
                    :key="article.id"
                    :article="article"/>
    </section>
  </section>
</template>

<script>
import ContentCard from "@/components/composite/cards/content-card.vue";
import freshArticle from "@/components/composite/cards/fresh-article.vue";
import miniContentCard from "@/components/composite/cards/mini-content-card.vue";

export default {
  name: "grid-splitter",
  components: {ContentCard, freshArticle, miniContentCard},
  data: () => ({
    articles: [],
  }),

  computed: {
    featuredArticles() {
      return this.articles.slice(0, 4);
    },
    otherArticles() {
      return this.articles.slice(4);
    },
  },
  mounted() {
    this.fetchData()
  },
  methods: {
    fetchData() {
      this.$axios.get('content_library.json').then(({data}) => {
        this.articles = data
      })
    },

  }


}
</script>

<style scoped lang="scss">
.grid-splitter {

  &-area {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    grid-template-rows: repeat(3, 190px);
    grid-template-areas:
    'id0 id0 id1'
    'id0 id0 id2'
    'id0 id0 id3';
    row-gap: 50px;
    column-gap: 100px;
    margin-bottom: 50px;
  }

  &-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    row-gap: 50px;
    column-gap: 90px;
  }


}
</style>
