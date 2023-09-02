<template>
  <section class="grid-splitter">

    <section v-if="clientWidth > 500" class="grid-splitter-area">
      <component v-for="(article, idx) in featuredArticles"
                 :key="article.id"
                 :article="article"
                 :style="{ 'grid-area': 'id' + idx }"
                 :is="idx === 0 ? 'fresh-article' : 'mini-content-card'"/>
    </section>
    <section class="grid-splitter-grid">
      <content-card v-for="article in paginateArticles"
                    :key="article.id"
                    :article="article"/>
    </section>

    <template v-if="totalOtherArticles > articlesPerPage">
      <pagination class="grid-splitter-pagination"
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
  }),
  computed: {
    ...mapGetters({
      g_articles: 'articles/g_articles',
      clientWidth: 'resize/g_clientWidth'
    }),

    featuredArticles() {
      return this.clientWidth > 960 ? this.g_articles.slice(0, 4) : this.clientWidth > 765 ?
        this.g_articles.slice(0, 3) : this.g_articles.slice(0, 2)
    },
    otherArticles() {
      return this.clientWidth > 960 ? this.g_articles.slice(4) : this.clientWidth > 765 ?
        this.g_articles.slice(3) : this.clientWidth > 500 ? this.g_articles.slice(2) : this.g_articles
    },
    paginateArticles() {
      const start = (this.currentPage - 1) * this.articlesPerPage
      const end = this.currentPage * this.articlesPerPage
      return this.otherArticles.slice(start, end)
    },
    totalOtherArticles() {
      return this.otherArticles.length
    },
    articlesPerPage() {
      return this.clientWidth <= 960 && this.clientWidth > 500 ? 4 : 3
    }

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
    @media screen and (max-width: 1516px) {

    }
    @media screen and (max-width: 1460px) {
      column-gap: 50px;
    }
    @media screen and (max-width: 1428px) {
      column-gap: 30px;
      row-gap: 40px;

    }

    @media screen and (max-width: 1280px) {
      row-gap: 20px;
      column-gap: 20px;
    }
    @media screen and (max-width: 1180px) {
      row-gap: 10px;
    }
    @media screen and (max-width: 960px) {
      grid-template-columns: repeat(2, 1fr);
      grid-template-areas:
    'id0 id0'
    'id0 id0'
    'id0 id0'
    'id1 id2';
      grid-template-rows: repeat(3, 150px);
    }
    @media screen and (max-width: 765px) {
      column-gap: 10px;
      grid-template-columns: repeat(1, 1fr);
      grid-template-areas:
    'id0 id0'
    'id0 id0'
     'id0 id0'
    'id1 id1';
      grid-template-rows: repeat(3, 150px);

    }
    @media screen and (max-width: 720px) {
      grid-template-rows: repeat(3, 135px);

    }
    @media screen and (max-width: 620px) {
      grid-template-rows: repeat(3, 120px);

    }
    @media screen and (max-width: 520px) {
      grid-template-rows: repeat(3, 100px);

    }
  }

  &-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    row-gap: 50px;
    column-gap: 90px;
    @media screen and (max-width: 1478px) {
      column-gap: 60px;
    }
    @media screen and (max-width: 1280px) {
      column-gap: 30px;
    }
    @media screen and (max-width: 960px) {
      grid-template-columns: repeat(2, 1fr);
      row-gap: 30px;
    }
    @media screen and (max-width: 650px) {
      column-gap: 20px;
      row-gap: 20px;
    }
    @media screen and (max-width: 500px) {
      grid-template-columns: repeat(1, 1fr);
    }

  }

  &-pagination {
    margin-top: 50px
  }

}
</style>
