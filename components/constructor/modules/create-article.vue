<template>
<div class="create-article container">
  <h2 class="create-article-title">Для редактирования или удаления существующих статей нажми "Редактирование" или начни создавать новую статью</h2>

</div>
</template>

<script>
export default {
  name: "create-article"
}
</script>

<style scoped lang="scss">
.create-article {
  &-title {
    max-width: 650px;
    font-size: 22px;
    text-align: center;
    margin: 0 auto;
    line-height: 40px;
  }
}
</style>
