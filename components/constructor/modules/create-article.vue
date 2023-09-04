<template>
  <div class="create-article">
    <h2 class="create-article-title">
      <div  v-if="step ===1">Начните создавать статью или передите в "Режим редактирования" для удаления и
        редактирования существующих статей</div>
    </h2>
    <div v-if="step ===2" style="text-align: center; margin: 15px 0">
      В случае ошибки во фрагменте или блоке, всегда можно вернуться к нему кликом на него
    </div>
    <construct-preview v-if="step === 1" @article="gettingAnArticle($event)" @close="$emit('close')"/>
    <construct-article @addChunk="article.chunks.push({id:article.chunks.length})"
                       :start-article="article" v-if="step === 2"/>

  </div>
</template>

<script>
import ConstructPreview from "@/components/constructor/modules/steps/construct-preview.vue";
import ConstructArticle from "@/components/constructor/modules/steps/construct-article.vue";

export default {
  name: "create-article",
  components: {ConstructArticle, ConstructPreview},
  props: {
    articleFromBase: Object
  },
  data: () => ({
    article: {},
    step: 1
  }),
  mounted() {
    if (Object.keys(this.articleFromBase).length) {
      this.article = this.articleFromBase
      console.log(this.articleFromBase)
      this.step = 2
    }
  },
  methods: {
    gettingAnArticle(event) {
      this.article = event
      this.step = 2
    },

  }

}
</script>

<style scoped lang="scss">
.create-article {
  margin-bottom: 60px;

  &-title {
    max-width: 700px;
    font-size: 20px;
    text-align: center;
    font-weight: 400;
    margin: 0 auto;
    line-height: 30px;
    border-bottom: 1px solid;
    padding-bottom: 10px;
    @media screen and (max-width: 520px) {
      font-size: 18px;
      max-width: 400px;
    }
  }

}
</style>
