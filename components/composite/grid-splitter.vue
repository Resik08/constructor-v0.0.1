<template>
  <section class="grid-splitter">

    <section class="grid-splitter-area">
      <component v-for="(article, idx) in featuredArticles"
                 :key="article.id"
                 :article="article"
                 :style="{ 'grid-area': 'id' + idx }"
                 :is="idx === 0 ? 'fresh-article' : 'mini-content-card'"/>
    </section>

    <section class="grid-splitter-grid">
      <content-card v-for="(article, idx) in paginateArticles"
                    :key="article.id"
                    :article="article"/>
    </section>

    <template v-if="totalOtherArticles > articlesPerPage">
      <pagination style="margin-top: 50px"
        @prev="currentPage--"
        @next="currentPage++"
        :total-items="totalOtherArticles"
        :items-per-page="articlesPerPage"
        :current-page.sync="currentPage"
      />
    </template>

  </section>
</template>
<script>
import { mapActions, mapGetters } from 'vuex'
import ContentCard from "@/components/composite/cards/content-card.vue"
import freshArticle from "@/components/composite/cards/fresh-article.vue"
import miniContentCard from "@/components/composite/cards/mini-content-card.vue"
import Pagination from "@/components/composite/pagination.vue";

export default {
  name: "grid-splitter",
  components: {Pagination, ContentCard, freshArticle, miniContentCard},
  data: () => ({
    currentPage: 1,
    articlesPerPage: 3,
  }),
  computed: {
    ...mapGetters({
      g_articles: 'articles/g_articles'
    }),

    featuredArticles() {
      return this.g_articles.slice(0, 4)
    },
    otherArticles() {
      return this.g_articles.slice(4)
    },
    paginateArticles() {
      const start = (this.currentPage - 1) * this.articlesPerPage
      const end = this.currentPage * this.articlesPerPage
      return this.otherArticles.slice(start, end)
    },
    totalOtherArticles() {
      return this.otherArticles.length
    },

  },
  mounted() {
    this.a_uploadArticles()
  },
  methods: {
    ...mapActions({
      a_uploadArticles: 'articles/a_uploadArticles'
    }),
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
