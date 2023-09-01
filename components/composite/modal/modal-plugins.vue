<template>
  <div class="modal-plugins">
    <div class="modal-plugins-body">
      <div @click="$emit('close')" style="display:flex; justify-content: right; cursor: pointer; margin-left: auto">X
      </div>
      <div style="display: flex;">
        <div>
          <div class="modal-plugins-body__menu" @click="changePlugin(controller)"
               v-for="controller in controllers" :key="controller.id">
            <div class="modal-plugins-body__menu-point"
                 :class="{'modal-plugins-body__menu-point-disable': controller.id === 4 && columnCount > 1 && controller.id !== 6,
                'modal-plugins-body__menu-point-active' : changeType === controller.type && changeType !== 'delete',
                   'modal-plugins-body__menu-point-delete' :controller.id === 6 &&  Object.keys(editObg).length,
                   'modal-plugins-body__menu-point-delete-disable' : controller.id === 6 &&  !Object.keys(editObg).length
                   }">
              <div> {{ controller.title }}</div>
              <div style="font-size: 12px; color: #777777; margin-top: 10px">{{ controller.description }}</div>
            </div>
          </div>

        </div>
        <div style="border: 1px solid #777777; width: 100%; padding: 10px;  margin: 5px 0  5px 30px;">
          <template v-if="changeType === 'title' || changeType === 'text' || changeType === 'list'">
            <div @click="addPlugins" style="text-align: right">Добавить текст в блок</div>
            <div style="height: 99%; overflow-y: auto">
              <quill-editor :key="resetHardKey" v-model="content" :options="editorOptions" :value="content"
                            @input="$emit('text', $event.target)"/>
            </div>
          </template>
          <template v-else>
            <div style="max-height: 99%; overflow-y: auto">
              <!-- дропзона для изображения-->
              <div style=" height: 290px" v-if="changeType === 'img'" @drop="handleFileDrop"
                   @dragover.prevent @dragenter.prevent @dragleave.prevent>
                <div style="display:flex; justify-content: space-between; align-items: center">
                  <div>Ссылка на изображение или перетащите изображение в это окно</div>
                  <div @click="addPlugins">Добавить изображение</div>
                </div>
                <input class="modal-plugins-input" type="text" placeholder="https://...." v-model="urlImage">
                <div v-if="urlImage ||baseImage" style="max-width: 400px; max-height: 400px; margin: 30px 0">
                  <img class="img" :src="urlImage ? urlImage : baseImage">
                </div>
                {{ urlImage }}
              </div>
              <!-- дропзона для слайдера-->
              <div v-if="changeType === 'slider'" @drop="handleFilesDrop"
                   @dragover.prevent @dragenter.prevent @dragleave.prevent>
                <div style="display:flex; justify-content: space-between; align-items: center">
                  <div style="font-size: 20px;">Ссылки на изображение или перетащите изображения в это окно (минимум
                    4)
                  </div>

                  <div>Создать слайдер</div>
                </div>
                <input class="modal-plugins-input" placeholder="https://...."
                       v-for="i in amount" :key="i" type="text" v-model="urlImages[i-1]">
                <div style="display:flex; justify-content: space-between">
                  <div @click="amount++">Добавить еще</div>
                  <div @click="amount--">Удалить один пункт</div>

                </div>
                <div style="display: grid; gap: 60px; grid-template-columns: repeat(4, 1fr); margin: 30px 0">
                  <div v-for="url in imagesSlider" :key="url">
                    <div style="width: 150px; height: 150px">
                      <img class="img" :src="url" alt="">
                    </div>
                  </div>
                </div>

              </div>
            </div>
          </template>

        </div>
      </div>

    </div>

  </div>
</template>

<script>
import { quillEditor } from 'vue-quill-editor';
import 'quill/dist/quill.core.css';
import 'quill/dist/quill.snow.css';
import 'quill/dist/quill.bubble.css';

export default {
  name: "modal-plugins",
  components: {quillEditor,},
  props: {
    columnIndex: Number,
    columnCount: Number,
    editObg: Object
  },
  data: () => ({
    editorOptions: {
      modules: {
        toolbar: [
          ['bold', 'italic', 'underline', 'strike'],
          ['blockquote', 'code-block'],
          [{list: 'ordered'}, {list: 'bullet'}],
          [{header: [1, 2, 3, 4, 5, 6, false]}],
          ['link'],
        ],
      },
    },
    amount: 3,
    resetHardKey: 0,
    controllers: [
      {id: 1, title: 'Заголовок', type: 'title'},
      {id: 2, title: 'Текст', type: 'text'},
      {id: 3, title: 'Изображение', type: 'img'},
      {id: 4, title: 'Слайдер', type: 'slider', description: 'Доступен только в одноколоночном режиме блока'},
      {id: 5, title: 'Нумерованный список', type: 'list'},
      {id: 6, title: 'Удалить этот фрагмент', type: 'delete'},
    ],
    changeType: 'title',
    content: '',
    urlImage: '',
    baseImage: '',
    urlImages: [],
    baseImages: [],
    plugin: {}

  }),
  computed: {
    imagesSlider() {
      const urlImages = this.urlImages || [];
      const baseImages = this.baseImages || [];

      return [...urlImages, ...baseImages];
    }
  },
  mounted() {
    if (this.editObg && Object.keys(this.editObg).length) {
      this.plugin = this.editObg
      this.changeType = this.plugin.type
      if (this.changeType === 'img') {
        this.baseImage = this.plugin.data

      } else if (this.changeType === 'title' || this.changeType === 'text' || this.changeType === 'list') {
        this.content = this.plugin.data
      }

    }
  },
  methods: {
    changePlugin(controller) {
      if (controller.id !== 6) {
        if (this.columnCount < 2 || controller.type !== 'slider') {
          this.changeType = controller.type;
        }
        this.resetHardKey++
      } else {
        if (this.plugin && Object.keys(this.plugin).length) {
          this.$emit('pluginTransfer', 'delete')
        }

      }

    },
    addPlugins() {
      if (this.changeType === 'img') {
        this.$set(this.plugin, 'data', this.urlImage ? this.urlImage : this.baseImage)
      } else if (this.changeType === 'title' || this.changeType === 'text' || this.changeType === 'list') {
        this.$set(this.plugin, 'data', this.content)
      }
      this.$set(this.plugin, 'type', this.changeType)
      this.$emit('pluginTransfer', this.plugin)
      this.$emit('close')


    },
    async handleFilesDrop(event) {
      event.preventDefault();
      const files = event.dataTransfer.files;
      for (let i = 0; i < files.length; i++) {
        let base = await this.readFileAsDataURL(files[i]);
        this.baseImages.push(base);
      }
    },
    async handleFileDrop(event) {
      event.preventDefault();
      const file = event.dataTransfer.files[0];
      this.baseImage = await this.readFileAsDataURL(file);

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
  }
}
</script>

<style scoped lang="scss">
.modal-plugins {
  position: fixed;
  top: 88px;
  left: 0;
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 9;

  &-body {
    padding: 20px;

    background: white;
    border-radius: 6px;
    width: 1400px;
    max-height: 550px;

    &__menu {
      font-size: 20px;
      cursor: pointer;

      margin: 5px 0;

      &-point {
        border: 1px solid;
        padding: 15px;
        color: #777777;
        background: transparent;

        &:hover {
          color: #39c407;
        }

        &-disable {
          color: red;

          &:hover {
            color: red;
          }
        }

        &-active {
          color: #39c407;
        }

        &-delete {
          background: #8c1a1a;

          &:hover {
            color: wheat;
          }

          &-disable {
            background: grey;

            &:hover {
              color: #777777;
            }
          }
        }

      }
    }
  }

  &-input {
    display: block;
    padding: 10px;
    margin: 10px 0;
    width: 100%;
    box-sizing: border-box;
    background: transparent;
    border-radius: 6px;
    border: 1px solid #777777;

    &:focus {
      outline: none;
    }
  }
}

::-webkit-scrollbar {
  width: 0;
}
</style>
