<template>
  <div class="construct-preview">
    <div v-for='item in inputsForm' :key='item.id'>
    <input-form :save-value='article[item.key]'  :item='item' :no-data='noData' @userData='dataUser(item, $event)'
                @imgFile="handleFileChange($event)" :key="resetHardKey"/>
    </div>

    <div class="construct-preview-message">{{ messageAboutUploaded }}</div>
    <div class="construct-preview__image">
      <div v-if="article.image">
        <img class="construct-preview__image-img" :src="article.image" alt="Загруженное изображение"/>
        <div class="construct-preview__image-close" @click="dataUser({key: 'image'}, '')">✖</div>
      </div>
      <div class="construct-preview__image-plug" v-if="!article.image">Нет изображения</div>
    </div>
    <div class="construct-preview__buttons">
      <div @click="$emit('close')" class="construct-preview__buttons-btn construct-preview__buttons-red">Отмена, передумал</div>
      <div @click="processed" class="construct-preview__buttons-btn construct-preview__buttons-green"
           :class="{'construct-preview__buttons-green-disable': Object.keys(article).length !== 5}">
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
  props: {
    saveObj: Object
  },
  data: () => ({
    inputsForm: inputStore.inputs,
    article: {},
    imageDataURL: '',
    noData: false,
    resetHardKey: 0

  }),
  computed: {
    messageAboutUploaded() {
      return this.article.image ?
        'Обложка загружена, вы можете удалить ее или продолжайте создание статьи'
        :
        'Нажмите кнопку загрузить или перетащите фаил в браузер, можно загрузить только одно изображение'
    },
  },
  created() {
    if (!Object.keys(this.saveObj).length) {
      const currentDate = new Date();
      const formattedDate = `${currentDate.getDate().toString().padStart(2, '0')}-${(currentDate.getMonth() + 1).toString().padStart(2, '0')}-${currentDate.getFullYear()}`;
      this.$set(this.article, 'date', formattedDate);
    }
  },
  mounted() {
    if(Object.keys(this.saveObj).length) {
      this.article = this.saveObj
      this.resetHardKey++
    }
  },
  methods: {
    dataUser(item, event) {
      this.$set(this.article, item.key, event)
      Object.keys(this.article).forEach((k) => this.article[k] === '' && delete this.article[k]);
    },
    async handleFileChange(event) {
      const file = event;
      this.imageDataURL = await this.readFileAsDataURL(file);
      this.$set(this.article, 'image', this.imageDataURL)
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
      if(Object.keys(this.article).length === 5) {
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

    &-btn {
      border-radius: 6px;
      padding: 10px;
      border: 1px solid;
      width: fit-content;
      margin-right: 40px;
      cursor: pointer;
      transition: 0.9s;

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
