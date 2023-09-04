<template>
  <div class="edit-article">
    <h2 class="edit-article-title">Для удаления или редактирования статьи выбирете ее из списка или воспользуйтесь
      поиском. Для создания новой статьи передите в "Режим создания"</h2>
    <div class="edit-article__box">


      <input v-model="searchText" @input="handleInputChange" class="edit-article-input" type="text"
             placeholder="Начните вводить (от трех символов)">

      <div class="edit-article__list">
        <div @click="changeArticle(article)" class="edit-article__list-items"
             :class="{'edit-article__list-items-active' : articleId === article.id}"
             v-for="article in list" :key="article.id">
          {{ article.title }}
        </div>
      </div>

      <div @click="processed" class="edit-article-btn" :class="{'edit-article-btn-disable' :   articleId === null}">
        Подтвердить выбор статьи
      </div>
    </div>
  </div>
</template>

<script>
import { mapGetters } from "vuex";

export default {
  name: "edit-article",

  data: () => ({
    isShow: false,
    article: {},
    articleId: null,
    searchText: '',
    searchArticles: []
  }),
  computed: {
    ...mapGetters({
      g_articles: 'articles/g_articles',
    }),
    list() {
      return this.searchText.length > 3 ? this.searchArticles : this.g_articles
    }
  },
  methods: {
    changeArticle(article) {
      this.articleId = article.id
      this.article = article


    },

    handleInputChange() {
      console.log('Введен текст:', this.searchText);
      if (this.searchText.length > 2) {
        const filteredArticles = this.g_articles.filter(article => {
          // Проверяем, соответствует ли article.title или article.description
          // введенному тексту (this.searchText)
          return (
            article.title.indexOf(this.searchText) !== -1 ||
            article.description.indexOf(this.searchText) !== -1
          );
        });
        this.searchArticles = filteredArticles;
        this.isShow = true;
      } else {
        this.searchArticles = []; // Очищаем массив, если введенный текст пустой
        this.isShow = false;
      }
    },
    processed() {
      if (this.articleId !== null) {
        this.$emit('changeArticle', this.article)
      }
    }

  }
}
</script>

<style scoped lang="scss">
.edit-article {
  padding: 0 24px;

  &-title {
    max-width: 700px;
    font-size: 20px;
    font-weight: 400;
    text-align: center;
    margin: 0 auto;
    line-height: 30px;
    border-bottom: 1px solid;
    padding-bottom: 10px;
    @media screen and (max-width: 520px) {
      font-size: 18px;
      max-width: 400px;
    }
  }

  &-input {
    border: 1px solid grey;
    padding: 15px;
    font-size: 16px;
    box-sizing: border-box;
    width: 100%;
    background: transparent;
    border-radius: 6px;

    &::placeholder {
      color: #777777;
    }

    &:focus {
      outline: none;
    }
  }

  &__box {
    justify-content: space-between;
    align-items: start;
    margin: 50px auto 0 auto;
    width: 50%;
    height: 100%;
  }


  &__list {
    max-height: 300px;
    overflow-y: auto;
    border: 1px solid grey;
    padding: 0 40px 40px 10px;
    border-radius: 6px;
    margin-top: 25px;

    &-items {
      font-size: 16px;
      margin: 15px;
      cursor: pointer;

      &:hover {
        font-weight: 600;
      }

      &-active {
        color: #0ea20e;
        font-weight: 600;
      }
    }
  }

  &-btn {
    border-radius: 6px;
    border: 1px solid;
    color: #0ea20e;
    padding: 10px;
    width: fit-content;
    margin: 20px auto 0 auto;
    cursor: pointer;
    transition: 0.9s;

    &:hover {
      background: #0ea20e;
      color: wheat;
      transition: 0.9s;
    }

    &-disable {
      color: white;
      background: #777777;

      &:hover {
        color: white;
        background: #777777;
      }
    }
  }
}

::-webkit-scrollbar {
  width: 0;
}
</style>
