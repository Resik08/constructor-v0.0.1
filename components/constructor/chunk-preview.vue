<template>
  <div class="chunk-preview">
    <start-chunk v-if="indexChunk === 0"
                 :date="chunk.date"
                 :image="chunk.image"
                 :title="chunk.title"
                 :description="chunk.description"/>

    <template v-else>
      <div style=" border: 1px dotted; padding: 40px">
        <div>
          <div style="font-size: 20px;text-align: center; color: #777777; margin-bottom: 20px">Формируем новый блок
          </div>
          <div style="display:flex; justify-content: center">
            <label style="margin-right: 20px; margin-bottom: 20px" v-for="option in options" :key="option.id">
              <input type="radio" style="cursor: pointer" :id="option.id" :value="option.id"
                     v-model="chunkLocal.columnCount" @change="handleColumnCountChange">
              {{ option.label }}
            </label>
          </div>
        </div>


        <div class="chunk-preview-grid">

          <div v-for="(column, columnIndex) in chunkLocal.columns"
               :class="getColumnsClass(chunkLocal.columnCount, columnIndex)">

            <div style="position: relative;"
                 v-for="(plugin, pluginIndex) in column"
                 :class="getPluginsClass(plugin.type, chunkLocal.columnCount, columnIndex)">


              <template   v-if="plugin.type === 'img'">
                <img  class="img" :src="plugin.data" alt="">
              </template>


            </div>
            <div class="g-pos-1-12"  @click="addPlugin(columnIndex)" v-if="column.length<2 "
                  style="border: 1px solid; cursor: pointer; min-height: 150px; display:flex; justify-content: center; align-items: center">
              <div>Начать заполнение</div>
            </div>


            <!--кнопка добавления-->

          </div>

        </div>
      </div>

    </template>


    <modal-plugins v-if="isShowModalPlugins"
                   :columnIndex="indexColumn"
                   :columnCount="chunkLocal.columnCount"
                   @pluginTransfer="addInChunk($event)"
                   @close="isShowModalPlugins=false"/>

  </div>
</template>
<script>


import StartChunk from "@/components/constructor/modules/tools/start-chunk.vue";
import ModalPlugins from "@/components/composite/modal/modal-plugins.vue";
import ModalPreview from "@/components/composite/modal/modal-preview.vue";

export default {
  name: "chunk-preview",
  components: {ModalPreview, ModalPlugins, StartChunk},
  props: {
    chunk: Object,
    indexChunk: Number,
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
    selectedOption: ''
  }),
  mounted() {
    if (this.chunk) {
      this.chunkLocal = this.chunk
      if (!this.chunkLocal.columns && this.indexChunk > 0) {
        this.$set(this.chunkLocal, 'columns', [])
      }

    }


  },
  methods: {
    addPlugin(columnIndex) {
      this.indexColumn = columnIndex
      this.isShowModalPlugins = true
    },
    addInChunk(event) {
      this.chunkLocal.columns[this.indexColumn].push(event)
      console.log(this.chunkLocal)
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
        'g-pos-3-3': (type === 'title' || type === 'text' || type === 'list') && cCount === 2 && cIndex === 0,
        'g-pos-2-5': type === 'img' && cCount === 2 && cIndex === 0,
        'g-pos-1-6': type === 'btn' && cCount === 2 && cIndex === 0,
        // две колонки - справа
        'g-pos-1-5': type === 'img' && cCount === 2 && cIndex === 1,
        'g-pos-7-6': type === 'btn' && cCount === 2 && cIndex === 1,
        'g-pos-2-4': (type === 'title' || type === 'text' || type === 'list') && cCount === 2 && cIndex === 1,
      }
      console.log(pluginsClass)
      return pluginsClass

    }
  }

}
</script>

<style scoped lang="scss">
.chunk-preview {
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
}
</style>
