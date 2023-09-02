<template>
  <div class="create-article">
    <h2 class="create-article-title">
      <div  v-if="step ===1">Начните создавать статью или передите в "Режим редактирования" для удаления и
        редактирования существующих статей</div>
    </h2>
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
  data: () => ({
    article: {},
    step: 1
  }),
  methods: {
    gettingAnArticle(event) {
      this.article = event
      this.step++
    },
    nextStep(event) {
      switch (event) {
        case 'back' :
          return this.step = 1
        case 'cansel':
          return this.$emit('close')
        case 'ready':
          return this.step = 3
      }

    }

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
