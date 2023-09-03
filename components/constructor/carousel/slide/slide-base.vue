<template>
  <div class="swiper-slide slide-base">
    <img :src="item" alt="">
  </div>
</template>

<script>
import mixinSlide from "./_mixin-slide";

export default {
  name: "slide-base",
  mixins: [mixinSlide],

}
</script>

<style scoped lang="scss">
.swiper-slide {
  all: unset;
  width: fit-content;



  img {
    display: block;
    width: 100%;
    object-fit: cover;
    -webkit-user-drag: none;
    user-select: none;
    -moz-user-select: none;
    -webkit-user-select: none;
    -ms-user-select: none;
  }
}

.slide-base {
  transition: all 0.8s;

  img {
    display: block;

    height: 300px ;
    object-fit: cover;
    -webkit-user-drag: none;
    user-select: none;
    -moz-user-select: none;
    -webkit-user-select: none;
    -ms-user-select: none;
    @media (max-width: 1586px) {
      height: 260px ;
    }
    @media (max-width: 1400px) {
      height: 230px ;
    }
    @media (max-width: 1150px) {
      height: 200px ;
    }
    @media (max-width: 619px) {
      height: 150px ;
    }
    @media (max-width: 420px) {
      height: 120px ;
    }
  }

  .play {
    position: absolute;
    top: 0;
    bottom: 0;
    left: 0;
    right: 0;
    margin: auto auto;
    width: 60px;
    height: 60px;
    background-color: white;
    border-radius: 100%;
    padding: 17px;
    cursor: pointer;
  }
}
</style>
