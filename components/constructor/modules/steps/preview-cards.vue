<template>
  <div class="preview-cards">
    <div class="preview-cards-grid-area">
      <fresh-article is-model :style="{ 'grid-area': 'id0' }" :article="article"/>
      <mini-content-card is-model :style="{ 'grid-area': 'id1'}" :article="article"/>
      <content-card is-model :style="{ 'grid-area': 'id2'}" :article="article"/>
    </div>
    <div class="preview-cards__control">
      <div @click="$emit('nextStep', 'back')" class="preview-cards__control-btn preview-cards__control-btn-blue">Назад к редактированию</div>
      <div @click="$emit('nextStep', 'cansel')" class="preview-cards__control-btn preview-cards__control-btn-red">Отменить создание</div>
      <div @click="$emit('nextStep', 'ready')" class="preview-cards__control-btn preview-cards__control-btn-green">Продолжаем</div>
    </div>
  </div>
</template>

<script>
import MiniContentCard from "@/components/composite/cards/mini-content-card.vue";
import FreshArticle from "@/components/composite/cards/fresh-article.vue";
import ContentCard from "@/components/composite/cards/content-card.vue";

export default {
  name: "preview-cards",
  components: {ContentCard, FreshArticle, MiniContentCard},
  props: {
    article: Object
  }
}
</script>

<style scoped lang="scss">
.preview-cards {
  &-grid-area {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    grid-template-rows: repeat(3, 190px);
    grid-template-areas:
    'id0 id0 id1'
    'id0 id0 id2'
    'id0 id0 id2';
    row-gap: 50px;
    column-gap: 90px;
    margin-top: 50px;
    margin-bottom: 60px;
  }

  &__control {
    display: flex;
    width: 50%;
    margin: 0 auto;


    &-btn {
      border-radius: 6px;
      padding: 10px;
      border: 1px solid;
      width: fit-content;
      margin-right: 40px;
      cursor: pointer;
      transition: 0.9s;

      &-blue {
        color: blue;

        &:hover {
          background: blue;
          color: #d0cccc;
        }
      }

      &-red {
        color: red;

        &:hover {
          background: red;
          color: #d0cccc;
        }
      }

      &-green {
        color: green;

        &:hover {
          background: green;
          color: #d0cccc;
        }
      }
    }
  }

}

</style>
