<template>
  <nuxt-link class="link" :to="!isModel ?`/${article.slug}` : '#'">
    <article class="content-card" @mouseover="colorBtn = true" @mouseleave="colorBtn = false">
      <section class="content-card__body">
        <h2 class="content-card__body-title">{{ article.title }}</h2>
        <p class="content-card__body-description">{{ article.description }}</p>
        <div class="content-card__body-wrapper" role="img">
          <img class="img" :src="article.image" alt="картинка" :class="{ scale: colorBtn }">
        </div>
        <footer class="content-card__footer">
          <time class="content-card__footer-date">{{ article.date }}</time>
          <div class="content-card__footer-btn" role="button"
               :class="{'content-card__footer-btn-hover' : colorBtn}">Подробнее
          </div>
        </footer>
      </section>
    </article>
  </nuxt-link>
</template>

<script>
export default {
  name: "content-card",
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
.content-card {
  background: white;
  border-radius: 6px;
  -webkit-box-shadow: 2px 2px 8px -2px rgba(34, 60, 80, 0.2);
  -moz-box-shadow: 2px 2px 8px -2px rgba(34, 60, 80, 0.2);
  box-shadow: 2px 2px 8px -2px rgba(34, 60, 80, 0.2);
  padding-bottom: 15px;
  cursor: pointer;

  &:hover {
    -webkit-box-shadow: 2px 2px 8px 1px rgba(34, 60, 80, 0.2);
    -moz-box-shadow: 2px 2px 8px 1px rgba(34, 60, 80, 0.2);
    box-shadow: 2px 2px 8px 1px rgba(34, 60, 80, 0.2);
  }

  &__body {
    padding: 16px 20px;

    &-title {
      font-size: 28px;
      font-weight: 600;
      min-height: 70px;
      text-align: center;
      border-bottom: 1px solid grey;
      padding-bottom: 15px;
      max-width: 300px;
      margin: 0 auto;
      -webkit-line-clamp: 2;
      -webkit-box-orient: vertical;
      display: -webkit-box;
      overflow: hidden;
      @media screen and (max-width: 1180px) {
        font-size: 22px;
      }
      @media screen and (max-width: 765px) {
        font-size: 18px;
        min-height: 60px;
      }
    }

    &-description {
      margin: 15px auto;
      text-align: center;
      font-size: 16px;
      line-height: 20px;
      color: #777777;
      -webkit-line-clamp: 3;
      -webkit-box-orient: vertical;
      display: -webkit-box;
      overflow: hidden;
      @media screen and (max-width: 765px) {
        font-size: 14px;
      }
    }

    &-wrapper {
      overflow: hidden;
      height: 290px;
      max-width: 440px;
      margin-bottom: 15px;
      @media screen and (max-width: 1180px) {
        height: 250px;
      }
      @media screen and (max-width: 960px) {
        height: 290px;
      }
      @media screen and (max-width: 765px) {
        height: 210px;
      }
      @media screen and (max-width: 588px) {
        height: 180px;
      }
      @media screen and (max-width: 500px) {
        height: 290px;
      }
      @media screen and (max-width: 430px) {
        height: 250px;
      }
      @media screen and (max-width: 370px) {
        height: 200px;
      }
    }

  }

  &__footer {
    display: flex;
    justify-content: space-between;
    align-items: center;

    &-date {
      font-weight: 600;
    }

    &-btn {
      font-size: 18px;
      cursor: pointer;
      text-align: right;
      @media screen and (max-width: 765px) {
        font-size: 16px;
      }
      @media screen and (max-width: 400px) {
        font-size: 14px;
      }


      font-weight: 600;
      transition: 1.3s;

      &-hover {
        color: #e73d3d;
        text-decoration: underline;
        transition: 1.3s;
      }
    }
  }
}


</style>
