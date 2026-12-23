<script lang="ts" setup>
type EffectName = "fade" | "slide" | "scale" | "rotate" | "bounce" | "grow";

defineProps<{
  name: EffectName;
  condition: boolean;
}>();
</script>

<template>
  <Transition :name="name">
    <slot v-if="condition" />
  </Transition>
</template>

<style scoped>
.grow-enter-active {
  animation: grow 0.3s;
}
.grow-leave-active {
  animation: grow 0.05s reverse;
}
@keyframes grow {
  0% {
    transform: scale(0);
  }
  100% {
    transform: scale(1);
  }
}
</style>
