<template>
 <div>
   <v-header/>
   <nuxt/>
   <v-footer/>
 </div>
</template>

<script>
import vHeader from "@/components/layout/v-header.vue"
import vFooter from "@/components/layout/v-footer.vue"
export default {
  name: "default",
  components: {
    vHeader,
    vFooter
  }
}
</script>

<style scoped lang="scss">

</style>
