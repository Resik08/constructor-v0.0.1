<template>
  <div class='input-registration'>

    <div class='input-registration-sub' :style='{marginTop: marginTop  + "px"}'>
      {{ item.title }}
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
    <div class="input-registration-message " v-if="noData && !value && item.type ==='file'">Это обязательное поле</div>
    <div v-if="error && Object.keys(error).includes(item.key)">
      <div class="input-registration-message" v-for="(value, key) in error[item.key]" :key="key">
        {{ value }}
      </div>
    </div>

  </div>
</template>
<script>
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
  }),

  created() {
    this.saveValue ? this.value = this.saveValue : this.value = ''
  },

  methods: {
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
    }
  }

}
</script>

<style scoped lang='scss'>
.input-registration {

  &-sub {

    font-weight: 600;
    margin-bottom: 4px;
    font-size: 12px;
    color: #777777;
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
    }
  }

  &-message {
    margin-top: 5px;
    font-size: 12px;
    color: #E22227;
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

input::-webkit-calendar-picker-indicator {
  opacity: 0;
  padding: -5px;
}

</style>
