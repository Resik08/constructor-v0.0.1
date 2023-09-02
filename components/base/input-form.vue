<template>
  <div class='input-registration'>
    <div class='input-registration__sub' :style='{marginTop: marginTop  + "px"}'>
      <div class="input-registration__sub-title">{{ item.title }}</div>
      <div v-if="item.id === 4" class="input-registration__sub-ico" @mouseover="checkMouse=true"
           @mouseleave="checkMouse = false">i
      </div>
      <div class="input-registration__sub-message" v-if="item.id === 4 && checkMouse">
        уникальный url для обращения к будующей странице
      </div>
    </div>

    <div>
      <div class="input-registration__control" v-if="item.id === 5">
        <div @click="loadOption(item, 'link')" class="input-registration__control-btn">Вставить ссылку</div>
        <div @click="loadOption(item, 'load')" class="input-registration__control-btn">Загрузить с компьютера</div>
      </div>
      <div class='input-registration-box'>
        <input v-if="item.type !== 'file'" class='input-registration-input'
               readonly
               onfocus="removeAttribute('readonly')"
               :type='item.type'
               :class='{"input-registration-input-errors" : !value && noData,}'
               :placeholder='item.placeholder' v-model='value'
               @keyup="$emit('userData', value)"
               @keyup.8='$emit("edit")'>

        <div v-else>
          <input style="display: none"
                 ref="fileInput"
                 type="file"
                 @change="handleFileChange"
          />
          <div class="input-registration__drop" @drop="handleFileDrop"
               @dragover.prevent @dragenter.prevent @dragleave.prevent>
            <div class="input-registration__drop-btn" @click.stop="openFileDialog">Загрузить</div>
            <div class="input-registration__drop-zone">Перетащите фаил сюда</div>
          </div>

        </div>

      </div>
    </div>
    <div class="input-registration-message " v-if="noData && !value && item.type ==='file'">Это обязательное поле</div>
    <div v-if="item.id === 4 && value !== ''" class="input-registration-available"
         :class="{'input-registration-available-green':!checkSlugAvailability(value),
         'input-registration-available-red': checkSlugAvailability(value)}">
      {{ !checkSlugAvailability(value) ? 'Доступно' : 'Занято, придумайте другой адрес' }}
    </div>
    <div v-if="error && Object.keys(error).includes(item.key)">
      <div class="input-registration-message" v-for="(value, key) in error[item.key]" :key="key">
        {{ value }}
      </div>
    </div>

  </div>
</template>
<script>
import { mapGetters } from "vuex";

export default {
  name: 'input-form',
  props: {
    item: {
      type: Object,
    },
    saveValue: {
      type: String,
    },
    noData: {
      type: Boolean,
      default: false,
    },
    marginTop: {
      type: String,
      default: '15',
    },
    error: {
      type: Object
    }
  },
  data: () => ({
    value: '',
    checkPassword: false,
    checkMouse: false
  }),

  created() {
    this.saveValue ? this.value = this.saveValue : this.value = ''
  },
  computed: {
    ...mapGetters({
      g_articles: 'articles/g_articles',
    }),

  },


  methods: {
    checkSlugAvailability(slug) {
      if (slug) {
        const verdict = this.g_articles.some(article => article.slug === slug);
        this.$emit('availabilityUrl', verdict)
        return verdict
      }

    },
    openFileDialog() {
      this.$refs.fileInput.value = null;
      this.$refs.fileInput.click();
    },
    handleFileChange(event) {
      const file = event.target.files[0];
      this.$emit('imgFile', file);
    },
    handleFileDrop(event) {
      event.preventDefault();
      const file = event.dataTransfer.files[0];
      this.$emit('imgFile', file);
    },
    loadOption(item, action) {
      if (action === 'link') {
        item.type = 'text'
        item.key = 'url'
        this.$emit('action', item.type)
      } else {
        item.type = 'file'
        item.key = 'image'
        this.$emit('action', item.type)
      }

    }
  }

}
</script>

<style scoped lang='scss'>
.input-registration {
  &__sub {
    display: flex;
    align-items: flex-start;
    position: relative;

    &-title {
      font-weight: 600;
      margin-bottom: 4px;
      font-size: 12px;
      color: #777777;
    }

    &-ico {
      display: flex;
      margin-left: 10px;
      justify-content: center;
      align-items: center;
      font-size: 12px;
      cursor: pointer;
      background: red;
      border-radius: 100%;
      height: 15px;
      width: 15px;
      color: wheat;
      font-weight: 600;
    }

    &-message {
      position: absolute;
      top: 20px;
      padding: 10px;
      max-width: 200px;
      background: wheat;
      line-height: 25px;
      z-index: 20;
      border-radius: 6px;
    }
  }

  &-input {
    width: 100%;
    box-sizing: border-box;
    padding: 10px 16px;
    border: 1px solid grey;
    border-radius: 4px;
    background: transparent;
    font-family: 'Roboto', sans-serif;

    &-time {
      padding: 8px 16px;

      &::placeholder {
        color: grey
      }
    }

    &::placeholder {
      color: grey;
    }

    &:focus {
      outline: none;
    }

    &-errors {
      border: 1px solid #e22227;
      color: #e22227;

    }
  }

  &__control {
    display: flex;
    justify-content: right;

    &-btn {
      padding: 5px;
      border: 1px solid grey;
      cursor: pointer;
      transition: 0.9s;
      @media screen and (max-width: 350px) {
        font-size: 12px;
      }

      &:hover {
        background: #777777;
        transition: 0.9s;
      }
    }
  }

  &__drop {
    border: 1px solid grey;
    border-radius: 6px;
    padding: 10px;
    display: flex;
    justify-content: space-between;
    align-items: center;

    &-btn {
      width: fit-content;
      padding: 10px;
      border-radius: 6px;
      cursor: pointer;
      color: #2c3d37;
      background: #939309;
      transition: 0.9s;

      &:hover {
        transition: 0.9s;
        background: #b7b718;
      }
    }

    &-zone {
      font-size: 18px;
      color: #39c0af;
      opacity: 0.5;
      width: 400px;
      @media screen and (max-width: 1141px) {
        width: fit-content;
      }
      @media screen and (max-width: 400px) {
        font-size: 14px;
      }

    }
  }

  &-message {
    margin-top: 5px;
    font-size: 12px;
    color: #E22227;
  }

  &-available {
    margin-top: 5px;
    font-size: 12px;

    &-green {
      color: #0ea20e;
    }

    &-red {
      color: #e22227;
    }
  }

  &-box {
    position: relative;

    &-wrapper {
      position: absolute;
      top: 0;
      right: 0;
      height: 40px;
      width: 40px;
      z-index: 1;
      opacity: 40%;
      border-radius: 100%;
      display: flex;
      justify-content: center;
      align-items: center;
      cursor: pointer;
      box-sizing: border-box;

      &:hover {
        background-color: #EAEAEA;
      }
    }

    img {
      position: absolute;
      top: 8px;
      opacity: 40%;
      right: 9px;
      cursor: pointer
    }
  }

  &-no-data {
    font-size: 12px;
    font-weight: 400;
    color: #E22227;
    margin-top: 5px;
  }
}


</style>
