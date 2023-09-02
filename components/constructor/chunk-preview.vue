<template>
  <div class="chunk-preview">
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
        <div class="chunk-preview-grid">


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
                <img class="img" :src="plugin.data" alt="">
              </template>

              <div class="pl-list" v-if="plugin.type === 'list'" v-html="plugin.data"/>

            </div>
            <!--кнопка добавления-->
            <div class="g-pos-1-12 chunk-preview-add-plugin" @click="addPlugin(columnIndex)"
                 v-if="column.length<2 && chunkLocal.isNew ">
              <div>Начать заполнение</div>
            </div>

          </div>


        </div>
        <div v-if="chunkLocal.isNew && chunkLocal.columns.length">
          <div class="chunk-preview-complete" @click="finishTheBlock"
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
import { mapMutations } from "vuex";

export default {
  name: "chunk-preview",
  components: {ModalPreview, ModalPlugins, StartChunk},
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
      m_isAddChunk: 'constructor/m_isAddChunk',
    }),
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
      console.log(pluginsClass)
      return pluginsClass

    },
    closeModal() {
      this.isShowModalPlugins = false
      this.pluginIndexEdit = null
    }
  }

}
</script>

<style  lang="scss">
.chunk-preview {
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
    min-height: 200px;

    &-column-2 {
      display: grid;
      grid-template-rows: min-content;
      grid-template-columns: repeat(6, 1fr);
      column-gap: 36px;
      row-gap: 40px;
      grid-auto-rows: max-content;

    }

    &-column-1 {
      display: grid;
      grid-template-rows: min-content;
      grid-template-columns: repeat(12, 1fr);
      column-gap: 36px;
      row-gap: 40px;
      grid-auto-rows: max-content;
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
    text-align: right;
  }
}


.pl-text {
  font-weight: 400;
  font-size: 16px;
  line-height: 24px;
  color: #1F1F1F;

}

.pl-title {
  position: relative;
  font-weight: 700;
  font-size: 28px;
  color: #1F1F1F;
  line-height: 36px;

}

.pl-list {
  line-height: 30px;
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
