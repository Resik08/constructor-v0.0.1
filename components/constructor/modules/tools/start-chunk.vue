<template>
  <div >
    <div v-if="variant" class="start-chunk">
      <div v-if="variant === 1" style="position: relative;" :style="{'height' : height + 'px'}">
        <img class="img" :src="image"
             alt="Главная картинка">
        <div class="start-chunk-gradient"/>
        <div class="start-chunk__v1">

          <div class="start-chunk__v1-date" v-html="date"/>
          <div class="start-chunk__v1-title" v-html="title"/>
          <div class="start-chunk__v1-description" v-html="description"/>
        </div>
      </div>

      <div v-if="variant === 2" class="start-chunk__v2">
        <div>
          <div class="start-chunk__v2-date" v-html="date"/>
          <div class="start-chunk__v2-title" v-html="title"/>
          <div class="start-chunk__v2-description" v-html="description"/>
        </div>
      </div>

    </div>
    <modal-preview v-if="!variant && isModeEdit" @variant="changeArt($event)"/>
  </div>
</template>

<script>
import ModalPreview from "@/components/composite/modal/modal-preview.vue";
import { mapMutations } from "vuex";

export default {
  name: "start-chunk",
  components: {ModalPreview},
  props: {
    date: String,
    variantChunk: Number,
    title: String,
    description: String,
    image: String,
    isModeEdit: {
      type: Boolean,
      default: false
    }
  },
  data:()=> ({
    height: 500,
    variant: null
  }),
  mounted() {
    if (this.variantChunk) {
      this.variant = this.variantChunk
    }
  },
  methods: {
    ...mapMutations({
      m_isAddChunk: 'constructor/m_isAddChunk',
    }),
     changeArt(event) {
      this.variant = event
       this.$emit('var', this.variant)
      this.m_isAddChunk(true)
    }
  }
}
</script>

<style scoped lang="scss">
.start-chunk {
  &-gradient {

  }
  &__v1 {
    position: absolute;
    left: 60px;
    bottom: 80px;
    &-date {
      margin-bottom: 10px;
      margin-top: 100px;
      color: #b61117;
      font-weight: bold;
    }
    &-title {
      margin-bottom: 20px;
      font-size: 28px;
      font-weight: 600;
      max-width: 800px;
      -webkit-line-clamp: 2;
      -webkit-box-orient: vertical;
      display: -webkit-box;
      overflow: hidden;
    }
    &-description {
      font-size: 16px;
      color: #313030;
      max-width: 600px;
      -webkit-line-clamp: 3;
      -webkit-box-orient: vertical;
      display: -webkit-box;
      overflow: hidden;
    }
  }

  &__v2 {
    display: flex;
    height: 400px;
    justify-content: center;
    text-align: center;
    &-date {
      margin-bottom: 20px;
      margin-top: 60px;
      color: #b61117;
      font-size: 20px;
      font-weight: bold;
    }
    &-title {
      margin-bottom: 30px;
      font-size: 28px;
      font-weight: 600;
      max-width: 800px;
      -webkit-line-clamp: 2;
      -webkit-box-orient: vertical;
      display: -webkit-box;
      overflow: hidden;
      line-height: 30px;
    }
    &-description {
      font-size: 16px;
      color: #313030;
      max-width: 800px;
      -webkit-line-clamp: 3;
      -webkit-box-orient: vertical;
      display: -webkit-box;
      overflow: hidden;
      line-height: 22px;
    }
  }
}
</style>
