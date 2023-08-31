<template>
  <div>
    <div class='radio-group' :class="{ 'radio-group-product': isFlex }">
      <div v-for='(item, index) in items'
           :key='index'
           :style='{marginBottom: distanceVertical, marginRight: index !== items.length -1 ? distanceHorizontal : 0  ,}'>
        <div
          class='d-flex checkbox'
          :class='{"mb-no-flex": !isFlex}'
          @click='changeRadio(item)'>

          <div class='radio-group__box' @mouseover='checkMouse = item.id' @mouseleave='checkMouse = ""'>

            <div style='display: block'>
              <div class='radio-group__box-checkbox'
                   :class='{ "radio-group__box-checkbox-hover" : changeType && checkMouse === item.id,
            "radio-group__box-checkbox-item" : change === item.title,
            "radio-group__box-checkbox-item-hover" : change === item.title && checkMouse === item.id,
          }'/>
            </div>
            <div class='radio-group__box-title'
                 :class='{
                "radio-group__box-title-hover" : checkMouse === item.id,
                "radio-group__box-title-hover-active" : checkMouse ===index && change === item.title,

               }'>
              {{ item.title }}
            </div>


          </div>

        </div>
        <div v-if="item.message" style="color: #e22227;  margin-top: 10px;  font-size: 12px;
      font-weight: 500;"> {{ item.message }}
        </div>
      </div>


    </div>
  </div>
</template>

<script>
export default {
  name: 'radioGroup',
  model: {
    prop: 'unit',
    event: 'change'
  },
  props: {
    items: {
      type: Array,
      required: true,
    },
    title: {
      type: String,
      default: '',
    },
    count: {
      type: Number
    },
    unit: {
      type: String
    },
    preOrder: {
      type: Boolean,
      required: false
    },
    isFlex: {
      type: Boolean,
      default: false,
    },
    distanceHorizontal: {
      type: String,
      default: '0px',
    },
    distanceVertical: {
      type: String,
      default: '0px',
    },
    changeType: {
      type: Boolean,
      default: false,
    },
    bigFont: {
      type: Boolean,
      default: false,
    },

  },


  data: () => ({
    change: '',
    checkMouse: '',

  }),
  watch: {
    unit: function (newValue) {
      this.change = newValue;
    }
  },

  mounted() {

    this.change = this.unit
    this.$emit('start', this.change)

  },

  methods: {
    changeRadio(item) {
      this.change = item.title
      this.$emit('change', item.title)

    },
  },
}
</script>

<style scoped lang='scss'>
.radio-group {

  &__box {
    display: flex;
    align-items: center;
    cursor: pointer;

    &-checkbox {
      display: flex;
      justify-content: center;
      align-items: center;
      margin-right: 10px;
      border: 1px solid #C4C4C4;
      border-radius: 100%;
      width: 20px;
      height: 20px;

      &-hover {
        @media screen and (max-width: 900px) {
          border: 1px solid #C4C4C4;
        }
        border: 1px solid #FF2D32;
      }

      &-disable {
        border: 1px solid #EAEAEA;
      }

      &-item {
        background-image: url("/ico/change-radio.svg");
        background-repeat: no-repeat;
        background-position: center;
        border: 2px solid #4A4A4A;

        &-hover {

          border: 2px solid #4A4A4A;
        }

        &-disable {
          background-image: url("/ico/radio-active.svg");
          background-repeat: no-repeat;
          background-position: center;
          border: 1px solid #EAEAEA;
        }

      }

    }

    &-title {
      width: fit-content;
      font-weight: 400;
      font-size: 14px;

      &-big-font {
        font-size: 16px;
      }

      &-bold {
        font-weight: bold;
      }

      &-disable {
        color: #EAEAEA;
      }

      &-hover {
        @media screen and (max-width: 900px) {
          color: black;
        }
        color: #C4C4C4;

        &-active {
          color: #777777
        }
      }

    }

  }

  &-product {
    display: flex;

  }


  img {
    -webkit-user-drag: none;
    display: block;
    width: 100%;
    height: 100%;
    object-fit: contain;
    -moz-user-select: none;
    -webkit-user-select: none;
    -ms-user-select: none;
    user-select: none;
  }
}
</style>
