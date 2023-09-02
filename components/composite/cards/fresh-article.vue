<template>
  <nuxt-link class="link" :to="!isModel ?`/${article.slug}` : '#'">
    <article class="fresh-article fresh-article-wrapper" @mouseover="colorBtn = true" @mouseleave="colorBtn = false">
      <img class="img" :src="article.image" alt="картинка" :class="{ scale: colorBtn }">
      <div class="fresh-article-gradient" role="presentation"/>
      <section class="fresh-article__content">
        <time class="fresh-article__content-date">{{ article.date }}</time>
        <h2 class="fresh-article__content-title">{{ article.title }}</h2>
        <p class="fresh-article__content-description">{{ article.description }}</p>
        <div class="fresh-article-btn" role="button" :class="{'fresh-article-btn-hover' : colorBtn}">Подробнее</div>
      </section>
    </article>
  </nuxt-link>
</template>

<script>
export default {
  name: "fresh-article",
  data: () => ({
    colorBtn: false
  }),
  props: {
    article: Object,
    isModel: {
      type: Boolean,
      default: false
    }
  }
}
</script>

<style scoped lang="scss">
.fresh-article {
  width: 100%;
  height: 100%;
  cursor: pointer;

  &-wrapper {
    position: relative;
    overflow: hidden;
    @media screen and (max-width: 1516px) {
      height: 660px;
    }
    @media screen and (max-width: 1428px) {
      height: 600px;
    }
    @media screen and (max-width: 1280px) {
      height: 500px;
    }
    @media screen and (max-width: 1180px) {
      height: 450px;
    }
    @media screen and (max-width: 1180px) {
      height: 450px;
    }
    @media screen and (max-width: 720px) {
      height: 400px;

    }

    @media screen and (max-width: 620px) {
      height: 350px;
    }
    @media screen and (max-width: 520px) {
      height: 300px;
    }
    @media screen and (max-width: 420px) {
      height: 250px;
    }
    @media screen and (max-width: 370px) {
      height: 200px;
    }
  }


  &__content {
    position: absolute;
    max-width: 400px;
    bottom: 80px;
    left: 76px;
    color: #dcd4d4;
    @media screen and (max-width: 1428px) {
      left: 60px;
    }
    @media screen and (max-width: 1280px) {
      left: 50px;
    }
    @media screen and (max-width: 1180px) {
      bottom: 30px;
      left: 35px;
    }



    &-date {
      color: #f14d4d;
      font-weight: 600;
      margin-bottom: 10px;
    }

    &-title {
      font-size: 26px;
      margin-bottom: 15px;
      font-weight: 600;
      -webkit-line-clamp: 2;
      -webkit-box-orient: vertical;
      display: -webkit-box;
      overflow: hidden;
      @media screen and (max-width: 960px) {
        font-size: 22px;
      }
      @media screen and (max-width: 600px) {
        font-size: 18px;
      }
    }

    &-description {
      font-size: 16px;
      line-height: 24px;
      margin-bottom: 15px;
      -webkit-line-clamp: 3;
      -webkit-box-orient: vertical;
      display: -webkit-box;
      overflow: hidden;

      @media screen and (max-width: 600px) {
        font-size: 14px;
      }
    }
  }

  &-gradient {
    position: absolute;
    top: 0;
    right: 0;
    bottom: 0;
    left: 0;
    background: linear-gradient(
        360deg,
        rgba(0, 0, 0, 0.2861519607843137) 0%,
        rgba(0, 0, 0, 1) 0%,
        rgba(0, 0, 0, 0.7959558823529411) 0%,
        rgba(0, 0, 0, 1) 0%,
        rgba(255, 255, 255, 0) 70%
    );
  }

  &-btn {
    font-size: 18px;
    cursor: pointer;

    &-hover {
      color: #EAEAEA;
      text-decoration: underline;
    }
  }
}


</style>
