<template>
  <div v-if="Object.keys(article).find(el => el === 'chunks')" class="construct-article">
    <div class="construct-article-chunks" >
       <div v-for='(chunk, chunkIndex) in article.chunks'>
         <chunk-preview  v-if="start"
                         :key='chunkIndex'
                         :chunk="chunk"
                         :indexChunk="chunkIndex"
         />
       </div>
    </div>
    <pre>{{ article }}</pre>

    <div v-if="g_isAddChunk" @click="addNewChunk" class="construct-article__add">
      <div style="text-align: center">
        <div class="construct-article__add-title">
          {{ article.chunks.length <= 1 ? 'Создать первый блок!' : 'Добавить следующий блок' }}
        </div>
        <div class="construct-article__add-description">Нажмите в любую точку этой области</div>
      </div>
    </div>


  </div>
</template>

<script>
import ChunkPreview from "@/components/constructor/chunk-preview.vue";
import { mapGetters, mapMutations } from 'vuex'

export default {
  name: "construct-article",
  components: {ChunkPreview},
  props: {
    startArticle: Object
  },
  data: () => ({
    article: {},
    start: false,
    isNewChunk: true
  }),
  computed: {
    ...mapGetters({
      g_isAddChunk: 'constructor/g_isAddChunk'
    })
  },
  mounted() {
    this.article = this.startArticle;
    if (!('chunks' in this.article)) {
      let obj = {
        id: 0,
        date: this.article.date,
        title: this.article.title,
        description: this.article.description,
        image: this.article.image
      };
      this.$set(this.article, 'chunks', [obj]);
    }

  },
  methods: {
    ...mapMutations({
      m_isAddChunk: 'constructor/m_isAddChunk',
    }),
    addNewChunk() {

      this.m_isAddChunk(false)
      this.isNewChunk = false
      if (this.start) {
        this.$emit('addChunk')
      }
      this.start = true


    }
  }
}
</script>

<style scoped lang="scss">
.construct-article {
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
}
</style>
