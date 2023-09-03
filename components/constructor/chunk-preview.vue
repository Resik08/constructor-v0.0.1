<template>
  <div class="chunk-preview" @click="editChunk" >
    <start-chunk v-if="indexChunk === 0"
                 :is-mode-edit="isModeEdit"
                 :date="chunk.date"
                 :variant-chunk="chunk.variant"
                 :image="chunk.image"
                 :title="chunk.title"
                 :description="chunk.description"
                 @var="chunk.variant = $event"/>

    <template v-else>
      <div class="chunk-preview__blocks" :style="borderStyle">
        <div class="chunk-preview__edit" v-if="chunkLocal.isNew">
          <div class="chunk-preview__edit-title">Формируем новый блок
          </div>
          <div class="chunk-preview__edit-massage">В случае ошибки нажмите на зону добавленого фрагмента
          </div>
          <div class="chunk-preview__radio">
            <label class="chunk-preview__radio-label"
                   v-for="option in options" :key="option.id">
              <input type="radio" style="cursor: pointer" :id="option.id" :value="option.id"
                     v-model="chunkLocal.columnCount" @change="handleColumnCountChange">
              {{ option.label }}
            </label>
          </div>
        </div>
        <div class="chunk-preview-grid" :class="{'chunk-preview-grid-height': chunkLocal.isNew}">


          <div v-for="(column, columnIndex) in chunkLocal.columns"
               :class="getColumnsClass(chunkLocal.columnCount, columnIndex)">
            <div class="chunk-preview-plugins" @click="editPlugin(columnIndex, plugin, chunkLocal.isNew, pluginIndex)"
                 v-for="(plugin, pluginIndex) in column"
                 :class="getPluginsClass(plugin.type, chunkLocal.columnCount, columnIndex)">

              <div class="pl-title" v-if="plugin.type === 'title'">
                <div v-html="plugin.data"/>
              </div>


              <div class="pl-text" v-if="plugin.type === 'text'" v-html="plugin.data"/>


              <template v-if="plugin.type === 'img'">
                <img class="img" style="margin-bottom: 36px;" :src="plugin.data" alt="">
              </template>

              <div class="pl-list" v-if="plugin.type === 'list'" v-html="plugin.data"/>

              <div v-if="plugin.type === 'slider'">
                <carousel
                  :slider-id="'slider-' +  columnIndex + pluginIndex"
                  :items="plugin.data"
                  component-nav-ext="nav-ext-base"
                  component-slide="slide-base"
                  :options="{
                          grabCursor: true,
                          slidesPerView: 2,
                          spaceBetween: 14,
                         loop: true,
                         breakpoints: {

                      800: {
                          spaceBetween: 24,
                          slidesPerView: 3,
                      },

                      1300: {
                   spaceBetween: 28,
                    slidesPerView: 4,
                   }
      }
                        }"
                />
              </div>
            </div>
            <!--кнопка добавления-->
            <div class="g-pos-1-12 chunk-preview-add-plugin" @click="addPlugin(columnIndex)"
                 v-if="column.length<2 && chunkLocal.isNew ">
              <div>Начать заполнение</div>
            </div>

          </div>


        </div>
        <div v-if="chunkLocal.isNew && chunkLocal.columns.length">
          <div class="chunk-preview-complete" @click.stop="finishTheBlock"
               v-if="chunkLocal.columnCount === 1 ? chunkLocal.columns[0].length : chunkLocal.columns[0].length && chunkLocal.columns[1].length">
            Завершить блок
          </div>
        </div>

      </div>

    </template>


    <modal-plugins v-if="isShowModalPlugins"
                   :columnIndex="indexColumn"
                   :editObg="editObg"
                   :columnCount="chunkLocal.columnCount"
                   @pluginTransfer="addInChunk($event)"
                   @close="closeModal()"/>

  </div>
</template>
<script>


import StartChunk from "@/components/constructor/modules/tools/start-chunk.vue";
import ModalPlugins from "@/components/composite/modal/modal-plugins.vue";
import ModalPreview from "@/components/composite/modal/modal-preview.vue";
import { mapGetters, mapMutations } from "vuex";
import carousel from "@/components/constructor/carousel/carousel.vue";

export default {
  name: "chunk-preview",
  components: {ModalPreview, ModalPlugins, StartChunk, carousel},
  props: {
    chunk: Object,
    indexChunk: Number,
    isModeEdit: {
      type: Boolean,
      default: false
    }
  },
  data: () => ({
    isShowModalPlugins: false,
    indexColumn: null,
    options: [
      {id: 1, label: '1 колонка'},
      {id: 2, label: '2 колонки'}
    ],
    chunkLocal: {},
    editMode: false,
    selectedOption: '',
    editObg: {},
    pluginIndexEdit: null
  }),
  computed: {
    ...mapGetters({
      g_clientWidth: 'resize/g_clientWidth'
    }),
    borderStyle() {
      return {
        border: this.chunkLocal.isNew ? '1px dotted' : 'none',
      };
    },
  },
  mounted() {
    if (this.chunk) {
      this.chunkLocal = this.chunk
      if (!this.chunkLocal.columns && this.indexChunk > 0) {
        this.$set(this.chunkLocal, 'columns', [])
        this.$set(this.chunkLocal, 'isNew', true)
      }

    }


  },
  methods: {
    ...mapMutations({
      m_isAddChunk: 'constructorStore/m_isAddChunk',
    }),
    editChunk() {
      if (this.isModeEdit) {
        this.chunkLocal.isNew = true
      }
    },
    addPlugin(columnIndex) {
      this.editObg = {}
      this.indexColumn = columnIndex
      this.isShowModalPlugins = true
    },
    addInChunk(event) {
      if (event === 'delete') {
        this.chunkLocal.columns[this.indexColumn].splice(this.pluginIndexEdit, 1)
        this.closeModal()
      } else {
        if (this.pluginIndexEdit !== null) {
          this.chunkLocal.columns[this.indexColumn][this.pluginIndexEdit] = {}
          this.chunkLocal.columns[this.indexColumn][this.pluginIndexEdit] = event
          this.pluginIndexEdit = null
        } else {
          this.chunkLocal.columns[this.indexColumn].push(event)
        }
      }


    },

    editPlugin(columnIndex, plugin, isNew, pluginIndex) {
      if (isNew) {
        this.indexColumn = columnIndex
        this.editObg = {}
        this.$set(this.editObg, 'type', plugin.type)
        this.$set(this.editObg, 'data', plugin.data)
        console.log()
        this.pluginIndexEdit = pluginIndex
        this.isShowModalPlugins = true
      }
    },

    handleColumnCountChange() {
      this.chunkLocal.columns = [];
      if (this.chunkLocal.columnCount === 1) {
        this.chunkLocal.columns.push([]);
      } else {
        this.chunkLocal.columns.push([]);
        this.chunkLocal.columns.push([]);
      }

    },
    finishTheBlock() {
      this.chunkLocal.isNew = false
      this.m_isAddChunk(true)
    },

    getColumnsClass(columnCount, columnIndex) {
      let columnClass = {
        'chunk-preview-grid-column-2': columnCount === 2,
        'chunk-preview-grid-column-1': columnCount === 1,
        'g-pos-1-12': columnCount === 1,
        'g-pos-1-6': columnCount === 2 && columnIndex === 0,
        'g-pos-7-6': columnCount === 2 && columnIndex === 1,
      }
      if (this.g_clientWidth < 1140) {
        columnClass = [
          // всегда одна колонка
          'grid-column-1',
          'g-pos-1-12',
        ]
      }

      return columnClass
    },
    getPluginsClass(type, cCount, cIndex) {
      console.log(type, cCount, cIndex)
      let pluginsClass = {
        // одна колонка
        'g-pos-1-12': (type === 'img' || type === 'slider') && cCount === 1,
        'g-pos-3-8': (type === 'img') && cCount === 1,
        'g-pos-4-6': (type === 'text' || type === 'title') && cCount === 1,
        // две колонки - слева
        'g-pos-3-4': (type === 'title' || type === 'text' || type === 'list') && cCount === 2 && cIndex === 0,
        'g-pos-2-5': type === 'img' && cCount === 2 && cIndex === 0,
        'g-pos-1-6': type === 'btn' && cCount === 2 && cIndex === 0,
        // две колонки - справа
        'g-pos-1-5': type === 'img' && cCount === 2 && cIndex === 1,
        'g-pos-7-6': type === 'btn' && cCount === 2 && cIndex === 1,
        'g-pos-2-4': (type === 'title' || type === 'text' || type === 'list') && cCount === 2 && cIndex === 1,
      }
      if (this.g_clientWidth > 960 && this.g_clientWidth < 1140) {
        // всегда одна колонка
        pluginsClass = {
          'g-pos-3-8': type !== 'slider',
          'g-pos-1-12': type === 'slider',
        }
      }

      if (this.g_clientWidth <= 960) {
        // всегда одна колонка
        pluginsClass = {
          'g-pos-2-10': type !== 'slider',
          'g-pos-1-12': type === 'slider',
        }
      }

      return pluginsClass

    },
    closeModal() {
      this.isShowModalPlugins = false
      this.pluginIndexEdit = null
    }
  }

}
</script>

<style lang="scss">
.chunk-preview {
  margin-bottom: 86px;

  &-plugins {
    position: relative;
  }

  &-grid {
    display: grid;
    grid-template-rows: min-content;
    grid-template-columns: repeat(12, 1fr);
    column-gap: 36px;
    row-gap: 40px;
    grid-auto-rows: max-content;

    &-height {
      min-height: 200px;
    }
    @media (max-width: 500px) {
      display: block;

    }

    &-column-2 {
      display: grid;
      grid-template-rows: min-content;
      grid-template-columns: repeat(6, 1fr);
      column-gap: 36px;
      row-gap: 40px;
      grid-auto-rows: max-content;
      @media (max-width: 500px) {
        display: block;
        margin-bottom: 30px;
        margin-top: 30px;
      }
    }

    &-column-1 {
      display: grid;
      grid-template-rows: min-content;
      grid-template-columns: repeat(12, 1fr);
      column-gap: 36px;
      row-gap: 40px;
      grid-auto-rows: max-content;
      @media (max-width: 500px) {
        display: block;
        margin-bottom: 30px;
        margin-top: 30px;
      }
    }


    $gspan: 1 1, 1 3, 1 4, 1 5, 1 6, 1 8, 1 12,
    2 2, 2 3, 2 4, 2 5, 2 8, 2 10,
    3 3, 3 4, 3 8,
    4 1, 4 6,
    7 5, 7 6;

    @each $start, $countColumn in $gspan {
      .g-pos-#{$start}-#{$countColumn} {
        grid-column: $start / span $countColumn;
      }
    }
  }


  &__blocks {
    border: 1px dotted;
    padding: 40px;
    @media (max-width: 1600px) {
      padding: 0px;
      margin: 10px;
    }
  }

  &__edit {
    &-title {
      font-size: 20px;
      text-align: center;
      color: #777777;
      margin-bottom: 20px;
    }

    &-massage {
      text-align: center;
      margin-bottom: 15px;
    }
  }

  &__radio {
    display: flex;
    justify-content: center;

    &-label {
      margin-right: 20px;
      margin-bottom: 20px;
    }
  }

  &-add-plugin {
    border: 1px solid;
    cursor: pointer;
    min-height: 150px;
    display: flex;
    justify-content: center;
    align-items: center;
  }

  &-complete {
    margin-left: auto;
    padding: 5px;
    cursor: pointer;
    background: #39c0af;
    width: fit-content;
    margin-top: 10px;
    border-radius: 6px;
    color: #1f6c1f;
  }
}


.pl-text {
  font-weight: 400;
  font-size: 16px;
  line-height: 24px;
  color: #1F1F1F;
  margin-bottom: 36px;
  @media (max-width: 960px) {
    font-size: 14px;
  }
  @media (max-width: 500px) {
    font-size: 12px;
  }

}

.pl-title {
  position: relative;
  font-weight: 700;
  font-size: 28px;
  color: #1F1F1F;
  line-height: 36px;
  margin-bottom: 36px;
  @media (max-width: 960px) {
    font-size: 22px;
  }
  @media (max-width: 500px) {
    font-size: 18px;
  }

}

.pl-list {
  line-height: 30px;
  margin-bottom: 36px;
}

ul {
  font-weight: 400;
  font-size: 16px;
  line-height: 170%;
  color: #1F1F1F;

  li {
    position: relative;
    list-style-type: none;
    padding: 0 0 24px 0;
  }

  li::before {
    position: absolute;
    content: url(/ico/rectangle-red.svg);
    top: -2px;
    left: -56px;

  }

}

</style>
