<template>
  <main class="container indexPage">
    <div class="indexPage-zone">
      <grid-splitter/>
    </div>
    <modal-create v-if='g_modalCreate'/>
  </main>
</template>

<script>
import { mapGetters } from "vuex";
import GridSplitter from "@/components/composite/grid-splitter.vue";
import ModalCreate from "@/components/composite/modal/modal-create.vue";

export default {
  name: 'index',
  components: {ModalCreate, GridSplitter},
  data: () => ({}),
  computed: {
    ...mapGetters({
      g_modalCreate: 'control/g_modalCreate',
    }),
  },

  mounted() {},
  methods: {}
};
</script>

<style lang="scss">
.indexPage {
  padding: 0 24px;
  @media screen and (max-width: 600px) {
    padding: 0 12px;
  }
  &-zone {
    padding: 56px 0;
  }
}
</style>
