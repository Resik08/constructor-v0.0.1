<template>
  <div v-if="totalPages > 1">
    <div class="pagination">
      <div @click="pageChange('prev')" class="pagination-btn"
           :class="{'pagination-btn-disabled': currentPage <= 1}">предыдущая
      </div>
      <div  v-for="numPage in visiblePages" :key="numPage" @click="setCurrentPage(numPage)"
           :class="{ 'pagination-button': true, 'pagination-button-active': currentPage === numPage }">
        {{ numPage }}
      </div>
      <div @click="pageChange('next')" class="pagination-btn"
           :class="{'pagination-btn-disabled': currentPage >= totalPages}">следующая
      </div>
    </div>
  </div>
</template>

<script>
import { mapGetters } from "vuex";

export default {
  props: {
    totalItems: {
      type: Number,
      required: true
    },
    itemsPerPage: {
      type: Number,
      default: 10
    },
    currentPage: {
      type: Number,
      default: 1
    }
  },
  computed: {
    ...mapGetters({
      clientWidth: 'resize/g_clientWidth'
    }),

    totalPages() {
      return Math.ceil(this.totalItems / this.itemsPerPage);
    },
    numberOfLinks() {
      return this.clientWidth > 625 ? 5: this.clientWidth <= 470 ? 1 : 3
    },
    visiblePages() {
      const halfVisibleCount = Math.floor(this.numberOfLinks / 2);
      const lastPage = this.totalPages;

      let startPage = Math.max(this.currentPage - halfVisibleCount, 1);
      let endPage = Math.min(startPage + this.numberOfLinks - 1, lastPage);

      if (endPage - startPage < this.numberOfLinks - 1) {
        startPage = Math.max(endPage - this.numberOfLinks + 1, 1);
      }
      return Array.from({length: endPage - startPage + 1}, (_, index) => startPage + index);
    },

  },
  methods: {
    setCurrentPage(page) {
      this.$emit('update:currentPage', page);
    },
    pageChange(action) {
      if (action === 'prev') {
        if(this.currentPage > 1){
          this.$emit('prev')
        }
      } else {
        if(this.currentPage < this.totalPages){
          this.$emit('next')
        }

      }
    }

  }
};
</script>

<style scoped lang="scss">
.pagination {
  display: flex;
  justify-content: space-between;
  margin: 0 auto;
  align-items: center;
  width: 60%;
  padding: 20px;
  @media screen and (max-width: 1000px) {
    width: 100%;
  }

  &-button {
    cursor: pointer;
    padding: 10px;
    border: 1px solid grey;

    &-active {
      background-color: grey;
    }
  }

  &-btn {
    color: green;
    font-size: 20px;
    font-weight: 600;
    cursor: pointer;
    @media screen and (max-width: 390px) {
      font-size: 16px;
    }
    &:hover {
      color: #0ea20e;
    }
    &-disabled {
      color: #777777;
      &:hover {
        color: #777777;
      }
    }


  }
}

</style>

