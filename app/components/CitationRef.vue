<script setup lang="ts">
import type { Citation } from '~/types/chat'

defineProps<{
  citation: Citation
}>()
</script>

<template>
  <UPopover mode="hover" :open-delay="200" :close-delay="150">
    <button
      class="ml-0.5 inline-flex cursor-pointer items-baseline text-xs font-medium text-(--ui-primary) transition-colors hover:text-(--ui-primary)/80"
      :aria-label="`Source ${citation.id}: ${citation.title}`"
    >
      <sup class="font-semibold">[{{ citation.id }}]</sup>
    </button>

    <template #content>
      <div class="w-72 p-3">
        <p class="text-sm font-semibold text-(--ui-text-highlighted)">
          {{ citation.title }}
        </p>
        <p class="mt-1.5 text-xs leading-relaxed text-(--ui-text-muted)">
          {{ citation.snippet }}
        </p>
        <USeparator class="my-2" />
        <a
          :href="citation.url"
          target="_blank"
          rel="noopener noreferrer"
          class="inline-flex items-center gap-1 text-xs font-medium text-(--ui-primary) hover:underline"
        >
          <UIcon name="i-lucide-external-link" class="size-3" />
          Open on MDN
        </a>
      </div>
    </template>
  </UPopover>
</template>
