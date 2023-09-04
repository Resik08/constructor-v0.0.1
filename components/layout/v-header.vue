<template>
  <header class="v-header">
    <section class="container v-header__body">
      <h1 class="v-header__body-logo">My blog</h1>
      <div class="v-header-control" v-if="!g_modalCreate ">
        <div  @click="toggleViewMode" class="v-header__body-btn" role="button">
          {{ $route.path !== '/' ? "К списку статей" : "Открыть конструктор" }}
        </div>
      </div>
      <div class="v-header-control" v-if="g_modalCreate ">
        <div @click="m_isShowEdit(true)" v-if="!g_isShowEdit" class="v-header__body-btn v-header__body-separator">Режим редактирования</div>
        <div @click="m_isShowEdit(false)" v-if="g_isShowEdit" class="v-header__body-btn v-header__body-separator">Режим создания </div>
        <div v-if="g_modalCreate " @click="closeConstruct" class="v-header__body-btn">Закрыть конструктор</div>
      </div>
    </section>
  </header>
</template>

<script>
import {mapGetters, mapMutations} from "vuex";
export default {
  name: "v-header",
  data: () => ({
    isShow: false,
    isShowEdit: false,
  }),
  computed: {
    ...mapGetters({
      g_modalCreate: 'control/g_modalCreate',
      g_isShowEdit: 'control/g_isShowEdit',
    })
  },
  methods: {
    ...mapMutations({
      m_modalCreate: 'control/m_modalCreate',
      m_isCloseConstructor: 'control/m_isCloseConstructor',
      m_isShowEdit: 'control/m_isShowEdit',
      m_isAddChunk: 'constructorStore/m_isAddChunk',
      m_isEditMode: 'control/m_isEditMode',
    }),
    toggleViewMode() {
      if (this.$route.path !== '/') {
        this.$router.push('/')
      }
      else {
        this.m_modalCreate(true)
        this.m_isCloseConstructor(false)
      }
    },
    closeConstruct() {
      this.m_isCloseConstructor(true)
      this.m_isAddChunk(true)
      this.m_isEditMode(false)



    }
  }
}
</script>

<style scoped lang="scss">
.v-header {
  background: #f1e8e8;

  position: sticky;
  top: 0;
  z-index: 10;


  &__body {
    display: flex;
    padding: 20px 24px;
    justify-content: space-between;
    align-items: center;
    @media screen and (max-width: 600px) {
      padding: 20px 12px;
      display: block;
    }

    &-logo {
      font-size: 40px;
      font-weight: 500;
      @media screen and (max-width: 600px) {
        text-align: center;
        margin-bottom: 15px;
      }
    }


    &-btn {
      font-size: 14px;
      font-weight: 600;
      padding: 10px;
      border-radius: 12px;
      border: 1px solid;
      color: green;
      cursor: pointer;
      width: fit-content;
      @media screen and (max-width: 412px) {
        font-size: 12px;
      }


      &:hover {
        color: #0ea20e;
        transition: 1.3s;
      }
    }
    &-separator {
      margin-right: 35px;
      @media screen and (max-width: 412px) {
        margin-right: 20px;
      }
      @media screen and (max-width: 350px) {
        margin-right: 10px;
      }
    }
  }
  &-control {
    display:flex;
    @media screen and (max-width: 600px) {
      justify-content: center;
    }
  }


}
</style>
