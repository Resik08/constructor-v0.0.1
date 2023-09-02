<template>
  <nuxt-link class="link" :to="!isModel ?`/${article.slug}` : '#'">
    <article class="mini-content-card" @mouseover="colorBtn = true" @mouseleave="colorBtn = false">
      <div class="mini-content-card-wrapper" role="img">
        <img class="img" :src="article.image" alt="картинка" :class="{ scale: colorBtn }">
      </div>
      <section class="mini-content-card__content">
        <time class="mini-content-card__content-date">{{ article.date }}</time>
        <title class="mini-content-card__content-title">{{article.title}}</title>
        <p class="mini-content-card__content-description">{{article.description}}</p>
        <div class="mini-content-card-btn" role="button" :class="{'mini-content-card-btn-hover' : colorBtn}">Подробнее</div>
      </section>
    </article>
  </nuxt-link>
</template>

<script>
export default {
  name: "mini-content-card",
  props: {
    article: Object,
    isModel: {
      type: Boolean,
      default: false
    }
  },
  data: () => ({
    colorBtn: false
  }),
}
</script>

<style scoped lang="scss">
.mini-content-card {
  display: flex;
  background: white;
  border-radius: 6px;
  -webkit-box-shadow: 2px 2px 8px -2px rgba(34, 60, 80, 0.2);
  -moz-box-shadow: 2px 2px 8px -2px rgba(34, 60, 80, 0.2);
  box-shadow: 2px 2px 8px -2px rgba(34, 60, 80, 0.2);
  padding: 16px 20px 16px 10px;
  margin: 10px;
  cursor: pointer;


  &:hover {
    -webkit-box-shadow: 2px 2px 8px 1px rgba(34, 60, 80, 0.2);
    -moz-box-shadow: 2px 2px 8px 1px rgba(34, 60, 80, 0.2);
    box-shadow: 2px 2px 8px 1px rgba(34, 60, 80, 0.2);

  }

  &-wrapper {
    max-width: 170px;
    max-height: 117px;
    margin-right: 30px;
    overflow: hidden;
    position: relative;
    @media screen and (max-width: 1420px) {
      max-width: 140px;
      max-height: 100px;
    }
    @media screen and (max-width: 1280px) {
      max-width: 110px;
      max-height: 90px;
    }
    @media screen and (max-width: 1180px) {
      margin-right: 15px;
      max-width: 90px;
      max-height: 80px;
    }
    @media screen and (max-width: 1000px) {
      max-width: 70px;
      max-height: 60px;
    }
    @media screen and (max-width: 960px) {
      max-width: 110px;
      max-height: 90px;
    }
    @media screen and (max-width: 765px) {
      max-width: 90px;
      max-height: 80px;
    }
  }

  &__content {
  width: 100%;
    &-date {
      font-weight: 600;

    }

    &-title {
      font-weight: 600;
      font-size: 18px;
      margin: 10px 0;
      -webkit-line-clamp: 2;
      -webkit-box-orient: vertical;
      display: -webkit-box;
      overflow: hidden;
      min-height: 40px;
      @media screen and (max-width: 1280px) {
        font-size: 16px;
        min-height: 20px;
      }
      @media screen and (max-width: 960px) {
        font-size: 16px;
        min-height: 40px;
      }

    }

    &-description {
      font-size: 16px;
      -webkit-line-clamp: 2;
      -webkit-box-orient: vertical;
      display: -webkit-box;
      overflow: hidden;
      margin-bottom: 15px;
      @media screen and (max-width: 1280px) {
        font-size: 14px;
        margin-bottom: 10px;
      }

    }

  }

  &-btn {
    display: flex;
    justify-content: right;

    &-hover {
      color: #e73d3d;
      text-decoration: underline;
      transition: 1.3s;
    }
  }


}

</style>
