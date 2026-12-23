<script lang="ts" setup>
const props = defineProps<{
  label: string;
  icon: string;
  href: string;
}>();
const isOpen = useCookie("sidebar-is-open", { default: () => false });

const route = useRoute();
const activeClass = computed(() => (route.path === props.href) ? "bg-base-100 text-primary" : "");
</script>

<template>
  <li class="p-1">
    <NuxtLink :to="props.href" :class="activeClass" class="is-drawer-close:tooltip is-drawer-close:tooltip-right tooltip-primary" :data-tip="props.label" :aria-label="`${props.label} navigation link`">
      <Icon :name="props.icon" size="24" />
      <EffectWrapper name="grow" :condition="isOpen" appear>
        <span class="inline-block whitespace-nowrap">{{ props.label }}</span>
      </EffectWrapper>
    </NuxtLink>
  </li>
</template>
