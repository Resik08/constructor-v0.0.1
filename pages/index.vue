<template>
  <main class="container">
    <div style="padding: 56px 0;">
      <grid-splitter :articles="articles"/>
    </div>
  </main>
</template>

<script>
/*import {mapGetters, mapMutations} from "vuex";*/
import GridSplitter from "@/components/composite/grid-splitter.vue";

export default {
  name: 'index',
  components: {GridSplitter},
  data: () => ({
    articles: [],
  }),
  mounted() {
    this.fetchData()
  },
  methods: {
    fetchData() {
      this.$axios.get('content_library.json').then(({data}) => {
        this.articles = data
      })
    },
  }

};
</script>

<style lang="scss">

</style>
