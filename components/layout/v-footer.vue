<template>
  <div class="v-footer container">
    <div class="v-footer__box">
      <div class="v-footer__box-message">Конструктор статей версия 0.0.1</div>
      <div class="v-footer__box-message">2023</div>
    </div>

  </div>
</template>

<script>
export default {
  name: "v-footer"
}
</script>

<style scoped lang="scss">
.v-footer {
  &__box {
    display: flex;
    justify-content: space-between;
    padding: 20px;
    align-items: center;
    border-top: 1px solid;
    font-size: 20px;
    &-message {
      font-size: 16px;
      @media screen and (max-width: 600px) {
        font-size: 14px;
      }
    }
  }
}
</style>
