<template>
  <div v-if="Object.keys(article).find(el => el === 'chunks')" class="construct-article">
    <div class="construct-article-chunks" >
       <div v-for='(chunk, chunkIndex) in article.chunks'>
         <chunk-preview  v-if="start"
                         :is-mode-edit="true"
                         :key='chunkIndex'
                         :chunk="chunk"
                         :indexChunk="chunkIndex"/>

       </div>

    </div>
    <div v-if="g_isAddChunk" @click="addNewChunk" class="construct-article__add">
      <div style="text-align: center">
        <div class="construct-article__add-title">
          {{ article.chunks[0].variant > 0 ?  article.chunks.length <= 1 ? 'Создать первый блок!' : 'Добавить следующий блок' : 'Начнем создавать' }}
        </div>
        <div class="construct-article__add-description">Нажмите в любую точку этой области</div>
      </div>
    </div>
    <div style="display:flex; justify-content: right">

      <div class="construct-article-add-articles container" @click="addArticles()" v-if="article.chunks.length > 2" >
        {{!g_isEditMode ? 'Завершить статью' : 'Сохранить изменения'}}
      </div>
    </div>

  </div>
</template>

<script>
import ChunkPreview from "@/components/constructor/chunk-preview.vue";
import { mapActions, mapGetters, mapMutations } from 'vuex'

export default {
  name: "construct-article",
  components: {ChunkPreview},
  props: {
    startArticle: Object
  },
  data: () => ({
    article: {},
    start: false,

  }),
  computed: {
    ...mapGetters({
      g_isAddChunk: 'constructorStore/g_isAddChunk',
      g_articles: 'articles/g_articles',
      g_isEditMode: 'control/g_isEditMode',
    })
  },
  mounted() {
    console.log(3)



    if (!('chunks' in this.startArticle)) {
      this.article= this.startArticle
      console.log(4)
      this.article.id = this.g_articles.length
      let obj = {
        id: this.g_articles.length ,
        date: this.article.date,
        title: this.article.title,
        description: this.article.description,
        image: this.article.image ? this.article.image : this.article.url,
        variant: this.article.variant
      };
      this.$set(this.article, 'chunks', [obj]);
    }
    else {
      if (Object.keys(this.startArticle).length) {
        let obj = copy(this.startArticle)
        this.article = obj;
        this.start = true
        this.m_isEditMode(true)
        console.log(6)
      }
    }

  },
  methods: {
    ...mapMutations({
      m_isAddChunk: 'constructorStore/m_isAddChunk',
      m_isCloseConstructor: 'control/m_isCloseConstructor',
      m_isEditMode: 'control/m_isEditMode',
      m_replaceArticle: 'articles/m_addNewArticle',
    }),
    ...mapActions({
      a_addArticle: 'articles/a_addArticle'
    }),
    addNewChunk() {

      this.m_isAddChunk(false)

      if (this.start) {
        this.$emit('addChunk')
      }
      this.start = true


    },
    addArticles() {
      this.article.chunks.forEach(chunk => {
        chunk.isNew = false;
      });
      if (this.g_isEditMode) {
     this.m_replaceArticle(this.article)
      }
      else {
        this.a_addArticle(this.article)
        this.m_isAddChunk(true)
      }
      this.m_isCloseConstructor(true)


    }
  }
}
</script>

<style scoped lang="scss">
.construct-article {
  padding: 0 24px;
  @media screen and (max-width: 600px) {
    padding: 0 12px;
  }
  &-chunks {
    margin-top: 30px
  }

  &__add {
    height: 200px;
    cursor: pointer;
    margin-top: 10px;
    display: flex;
    justify-content: center;
    align-items: center;
    width: 100%;
    border: 1px dotted green;

    &-title {
      font-size: 22px;
      margin-bottom: 10px;
    }

    &-description {

    }
  }
  &-add-articles {
    margin-top: 20px;
    border: 1px solid;
    padding: 10px;
    border-radius: 6px;
    background: green;
    color: wheat;
    cursor: pointer;
    &:hover {
      background: #10b710;
    }
  }
}
</style>
