<script lang="ts" setup>
const nav = useNavigation();
const session = useUserSession();
const user = computed(() => session.user?.value);
// const isOpen = useCookie("sidebar-is-open", { default: () => false });
</script>

<template>
  <div class="drawer-side is-drawer-close:overflow-visible">
    <!-- eslint-disable-next-line tailwindcss/no-custom-classname -->
    <label for="sidebar-drawer" aria-label="close sidebar" class="drawer-overlay" />

    <aside class="menu min-h-full bg-base-300 is-drawer-open:w-60 is-drawer-close:w-20 transition-all duration-300">
      <ul class="flex flex-col mx-auto my-1 gap-2">
        <li class="p-1">
          <label for="sidebar-drawer" aria-label="toggle sidebar" class="btn btn-ghost mx-auto px-3 is-drawer-close:tooltip is-drawer-close:tooltip-right tooltip-primary" data-tip="Toggle Sidebar">
            <Icon class="transition-transform duration-200 is-drawer-open:rotate-180 motion-reduce:transition-none" name="streamline-plump:arrow-right-circle-1" size="24" />
          </label>
        </li>
        <AppSidebarButton label="Home" icon="streamline-plump:home-1-remix" :href="nav.home" />
        <AppSidebarButton label="Locations" icon="streamline-plump:map-fold-remix" :href="nav.locations" />
        <AppSidebarButton label="Add Location" icon="streamline-plump:map-location-star-pin-remix" :href="nav.addLocation" />
        <AppSidebarButton v-if="user" class="p-1 pt-5 mt-5 border-t-base-100 border-t-2" label="Log Out" icon="streamline-plump:log" :href="nav.logout" />
      </ul>
    </aside>
  </div>
</template>
