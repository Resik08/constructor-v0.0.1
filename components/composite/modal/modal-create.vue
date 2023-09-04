<template>
  <div class="modal-container">
    <template v-if="!isShowModal">
      <div class="modal-container-right" :class='{"modal-container-right-close" : reverseAnimation}'/>
      <div class="modal-container-left" :class='{"modal-container-left-close" : reverseAnimation}'/>
    </template>
    <template v-if="isShowModal">
      <div class="modal-container__content">
        <div class="modal-container__content-scroll">
          <div class="container">
            <div class="modal-container__content-form">
              Создание/редактирование статьи
            </div>

            <edit-article @changeArticle="changeArticle($event)" v-if="g_isShowEdit "/>
            <create-article  v-if="!g_isShowEdit" :article-from-base="article" @close="closeModal"/>
            {{ g_isShowEdit }}
          </div>
        </div>
      </div>
    </template>
  </div>

</template>

<script>
import { mapGetters, mapMutations } from "vuex";
import CreateArticle from "@/components/constructor/modules/create-article.vue";
import EditArticle from "@/components/constructor/modules/edit-article.vue";

export default {
  components: {EditArticle, CreateArticle},
  data() {
    return {
      article:{},
      isShowModal: false,
      reverseAnimation: false,

    };
  },
  computed: {
    ...mapGetters({
      g_modalCreate: 'control/g_modalCreate',
      g_isCloseConstructor: 'control/g_isCloseConstructor',
      g_isShowEdit: 'control/g_isShowEdit',
    })
  },
  created() {
    setTimeout(() => {
      this.isShowModal = true;
    }, 1000);
  },
  watch: {
    g_isCloseConstructor(newValue) {
      if (newValue === true) {
        this.closeModal()
      }
    }
  },
  methods: {
    ...mapMutations({
      m_modalCreate: 'control/m_modalCreate',
      m_isCloseConstructor: 'control/m_isCloseConstructor',
      m_isShowEdit: 'control/m_isShowEdit',
    }),
    closeModal() {
      this.m_isCloseConstructor(true)
      this.isShowModal = false
      this.reverseAnimation = true
      const delay = async (ms) => await new Promise(resolve => setTimeout(resolve, ms))
      delay(600).then(() => this.m_modalCreate(false))
    },
    changeArticle(event) {
      this.article = event
      this.m_isShowEdit(false)
    }
  }
};
</script>

<style scoped lang="scss">
.modal-container {
  position: fixed;
  top: 88px;
  left: 0;
  width: 100%;

  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 9;
  @media screen and (max-width: 600px) {
    top: 139px;
  }

  &-right {
    background: #dec5c5;
    width: 100%;
    position: relative;
    animation-name: for-right;
    transition: 0.4s;
    animation-duration: 0.6s;
    height: 100%;
    animation-timing-function: linear;

    &-close {
      animation-name: for-right-close;
      transition: 0.4s;
      animation-duration: 0.6s;
      animation-timing-function: linear;
    }
  }

  &-left {
    position: relative;
    width: 100%;
    animation-name: for-left;
    transition: 0.4s;
    animation-duration: 0.6s;
    background: #dec5c5;
    height: 100%;
    animation-timing-function: linear;

    &-close {
      animation-name: for-left-close;
      transition: 0.4s;
      animation-duration: 0.6s;
      animation-timing-function: linear;
    }
  }

  &__content {
    position: relative;
    width: 100%;
    background: #dec5c5;
    height: 100%;
    transition: 0.2s;

    &-scroll {
      max-height: 90%;
      overflow-y: auto;
    }

    &-form {
      font-size: 28px;
      margin-bottom: 20px;
      font-weight: 600;
      text-align: center;
      margin-top: 25px;
      @media screen and (max-width: 520px) {
        font-size: 22px;
      }

    }
  }
}

@keyframes for-left {
  from {
    right: -50%;
  }
  to {
    right: 0;
  }
}

@keyframes for-right {
  from {
    left: -50%;
  }
  to {
    left: 0;
  }
}

@keyframes for-left-close {
  from {
    right: 0;
  }
  to {
    right: -50%;
  }
}

@keyframes for-right-close {
  from {
    left: 0;
  }
  to {
    left: -50%;
  }
}

::-webkit-scrollbar {
  width: 0;
}
</style>
