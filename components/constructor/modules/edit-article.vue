<template>
  <div class="edit-article">
    <h2 class="edit-article-title">Для удаления или редактирования статьи выбирете ее из списка или воспользуйтесь поиском. Для создания новой статьи передите в "Режим создания"</h2>
  </div>
</template>

<script>
export default {
  name: "edit-article"
}
</script>

<style scoped lang="scss">
.edit-article {
  &-title {
    max-width: 700px;
    font-size: 22px;
    font-weight: 400;
    text-align: center;
    margin: 0 auto;
    line-height: 40px;
    border-bottom: 1px solid;
    padding-bottom: 10px;
  }
}
</style>
