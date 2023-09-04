<template>
  <div class="construct-preview">
    <div v-for='item in inputsForm' :key='item.id'>
      <input-form :save-value='article[item.key]' :item='item' :no-data='noData' @userData='dataUser(item, $event)'
                  @imgFile="handleFileChange($event)" @availabilityUrl="isAvailability =$event" @action="actionFile = $event" />
    </div>

    <div class="construct-preview-message">{{ messageAboutUploaded }}</div>
    <div class="construct-preview__image">
      <div v-if="article.image || article.url">
        <img class="construct-preview__image-img" :src="article.image ? article.image : article.url" alt="Загруженное изображение"/>
        <div class="construct-preview__image-close" @click="dataUser({key: 'image'}, '')">✖</div>
      </div>
      <div class="construct-preview__image-plug" v-if="!article.image && !article.url">Нет изображения</div>
    </div>
    <div class="construct-preview__buttons">
      <div @click="$emit('close')" class="construct-preview__buttons-btn construct-preview__buttons-red">Отмена,
        передумал
      </div>
      <div @click="processed" class="construct-preview__buttons-btn construct-preview__buttons-green"
           :class="{'construct-preview__buttons-green-disable': Object.keys(article).length < 5 && isAvailability}">
        Все ок, продолжаем
      </div>
    </div>
  </div>
</template>

<script>
import { inputStore } from "@/mixins/create-form";
import InputForm from "@/components/base/input-form.vue";
import { mapMutations } from "vuex";

export default {
  name: "construct-preview",
  components: {InputForm},

  data: () => ({
    inputsForm: inputStore.inputs,
    article: {},
    imageDataURL: '',
    noData: false,
    actionFile: 'text',
    isAvailability: false

  }),
  computed: {
    messageAboutUploaded() {
      return this.actionFile !== 'text' ? this.article.image ?
          'Обложка загружена, вы можете удалить ее или продолжайте создание статьи' :
          'Нажмите кнопку загрузить или перетащите фаил в браузер, можно загрузить только одно изображение' :
        this.article.url ?
          'Обложка загружена, вы можете удалить ее или продолжайте создание статьи' :
          'Вставьте ссылку в поле, дождитесь загрузки'
    },
  },
  created() {

      const currentDate = new Date();
      const formattedDate = `${currentDate.getDate().toString().padStart(2, '0')}-${(currentDate.getMonth() + 1).toString().padStart(2, '0')}-${currentDate.getFullYear()}`;
      this.$set(this.article, 'date', formattedDate);

  },

  methods: {
    dataUser(item, event) {
      if (item.id === 5) {
        this.$set(this.article, 'image', event)
      }
      else {
        this.$set(this.article, item.key, event)
      }

      Object.keys(this.article).forEach((k) => this.article[k] === '' && delete this.article[k]);

    },
    async handleFileChange(event) {

      const file = event;
      this.imageDataURL = await this.readFileAsDataURL(file);
      this.$set(this.article, 'image', this.imageDataURL)
      Object.keys(this.article).forEach((k) => this.article[k] === '' && delete this.article[k]);
    },
    readFileAsDataURL(file) {
      return new Promise((resolve) => {
        const reader = new FileReader();
        reader.onload = (event) => {
          resolve(event.target.result);
        };
        reader.readAsDataURL(file);
      });
    },
    processed() {
      if (Object.keys(this.article).length === 5 && !this.isAvailability) {
        this.article.slug = this.article.slug.replace(/\//g, "");
        this.$emit('article', this.article)
      }
    }

  }
}

</script>

<style scoped lang="scss">
.construct-preview {
  width: 50%;
  margin: 0 auto;
  @media screen and (max-width: 850px) {
    width: 90%;
  }


  &-message {
    margin: 10px 0;
  }

  &__image {
    position: relative;
    width: fit-content;
    margin: 0 auto;

    &-img {
      width: 150px;
      border-radius: 6px;
    }

    &-close {
      position: absolute;
      cursor: pointer;
      top: -5px;
      padding: 2px 8px 4px 8px;
      border-radius: 100%;
      border: 1px solid;
      right: -5px;
      background: #777777;
      font-size: 20px;
      transition: 0.9s;

      &:hover {
        background: #c2b8b8;
        transition: 0.9s;
      }
    }

    &-plug {
      width: 150px;
      height: 155px;
      border-radius: 6px;
      background: #bbb8b8;
      display: flex;
      color: #777777;
      justify-content: center;
      align-items: center;
    }
  }


  &__buttons {
    display: flex;
    justify-content: center;
    align-items: center;
    margin-top: 20px;
    margin-bottom: 15px;
    @media screen and (max-width: 426px) {
     display: block;

    }

    &-btn {
      border-radius: 6px;
      padding: 10px;
      border: 1px solid;
      width: fit-content;
      margin-right: 40px;
      cursor: pointer;
      transition: 0.9s;
      @media screen and (max-width: 520px) {
        margin-right: 20px;
      }
      @media screen and (max-width: 426px) {

        margin: 0 auto 10px auto;
      }

    }

    &-red {
      color: red;

      &:hover {
        background: #ef2222;
        color: white;
        transition: 0.9s;
      }
    }

    &-green {
      color: green;

      &:hover {
        background: #0ea20e;
        color: white;
        transition: 0.9s;
      }

      &-disable {
        background: #dcdedc;
        color: #889188;

        &:hover {
          background: #dcdedc;
          color: #889188;
        }
      }
    }
  }
}


</style>
