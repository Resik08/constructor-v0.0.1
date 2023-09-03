<template>
  <div class="modal-preview">
    <div class="modal-preview__body">
      <div class="modal-preview-separator">
        <div class="modal-preview__body-title">
          Первый блок - это шапка (она обязательна), пожалуйста выбирете ее из готовых шаблонов
        </div>
        <div class="modal-preview__body-grid">
          <div @click="changeVariant = index +1" class="modal-preview__body-preview"
               :class="{'modal-preview__body-preview-active' : changeVariant === index+1}"
               v-for="(url, index) in arrayTypes" :key="index">
            <img class="img" :src="'/examples/'+ url" alt="">
          </div>
        </div>
      </div>
      <div @click="processed" class="modal-preview-btn" :class="{'modal-preview-btn-disable': changeVariant === null}">
        Выбрать
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: "modal-preview",
  data: () => ({
    arrayTypes: ['1.png', '2.png'],
    changeVariant: null,

  }),
  methods: {
    processed() {
      if (this.changeVariant !== null) {
        this.$emit('variant', this.changeVariant)
      }
    }
  }
}
</script>

<style scoped lang="scss">
.modal-preview {
  position: fixed;
  top: 88px;
  left: 0;
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 9;

  &__body {
    max-width: 1400px;
    background: wheat;
    padding: 50px;
    margin: 0 12px;
    @media (max-width: 1440px) {
      max-width: 1120px;
    }
    @media (max-width: 960px) {
      padding: 25px;
    }
    @media (max-width: 584px) {
      padding: 5px;
    }



    &-title {
      font-size: 24px;
      margin-bottom: 20px;
      @media (max-width: 1440px) {
        font-size: 20px;
      }
      @media (max-width: 960px) {
        font-size: 18px;
      }
      @media (max-width: 600px) {
        font-size: 16px;
      }
    }

    &-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 30px;
      margin: 10px;
      @media (max-width: 1120px) {
        grid-template-columns: repeat(2, 1fr);
      }
      @media (max-width: 806px) {
        grid-template-columns: repeat(1, 1fr);
      }
    }

    &-preview {
      padding: 20px;
      border: 4px solid #777777;
      cursor: pointer;
      @media (max-width: 1440px) {
        padding: 10px;
      }

      &-active {
        border: 4px solid green;
      }
    }
  }

  &-separator {
    border: 1px dotted #777777;
    padding: 30px;
    @media (max-width: 584px) {
      padding: 10px;
    }
  }

  &-btn {
    margin-left: auto;
    margin-top: 20px;
    padding: 10px 20px;
    color: #a61111;
    border: 1px solid;
    border-radius: 6px;
    width: fit-content;
    cursor: pointer;
    transition: 0.9s;

    &:hover {
      background: #a61111;
      color: wheat;
      transition: 0.9s;
    }

    &-disable {
      background: #777777;
      color: wheat;

      &:hover {
        background: #777777;
        color: wheat;
      }
    }
  }

}
</style>
