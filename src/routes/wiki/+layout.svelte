<script lang="ts">
  import { page } from '$app/state';

  let { data, children } = $props();
  let drawerOpen = $state(false);
</script>

<div class="drawer lg:drawer-open min-h-[calc(100vh-4rem)]">
  <input id="wiki-drawer" type="checkbox" class="drawer-toggle" bind:checked={drawerOpen} />

  <div class="drawer-content flex flex-col">
    <div class="flex-1 p-6 md:p-10 max-w-6xl w-full mx-auto">
      <!-- Mobile-only trigger -->
      <div class="mb-6 lg:hidden">
        <label for="wiki-drawer" class="btn btn-outline btn-sm gap-2">
          <svg xmlns="http://w3.org" fill="none" viewBox="0 0 24 24" class="w-4 h-4 stroke-current">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"></path>
          </svg>
          Wiki Menu
        </label>
      </div>
      <main>
        <!-- slug page content -->
        {@render children()}
      </main>
    </div>
  </div>

  <!-- Sidebar Drawer -->
  <div class="drawer-side z-20">
    <label for="wiki-drawer" aria-label="close sidebar" class="drawer-overlay"></label>

    <nav class="sm:card bg-base-100 text-base-content min-h-full w-72 p-4 flex flex-col">
      <ul class="menu w-full p-0 gap-1">
        <li class="menu-title">Wiki Menu</li>
        {#each data.pages as wikiPage}
          {const href = $derived(wikiPage.slug ? `/wiki/${wikiPage.slug}` : '/wiki')}
          {const isActive = $derived(page.url.pathname === href)}
          <li>
            <a {href} class={{ 'menu-active': isActive }} onclick={() => (drawerOpen = false)}>
              {wikiPage.title}
            </a>
          </li>
        {/each}
      </ul>
    </nav>
  </div>
</div>
