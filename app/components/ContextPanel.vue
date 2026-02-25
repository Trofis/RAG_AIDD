<script setup lang="ts">
import type { Citation } from '~/types/chat'

defineProps<{
  sources: Citation[]
}>()

const { close } = useContextPanel()
</script>

<template>
  <aside class="flex h-full w-80 shrink-0 flex-col border-l border-(--ui-border) bg-(--ui-bg)">
    <div class="flex items-center justify-between border-b border-(--ui-border) px-4 py-2.5">
      <h2 class="text-sm font-semibold">Retrieved Sources</h2>
      <UButton
        icon="i-lucide-x"
        color="neutral"
        variant="ghost"
        size="xs"
        aria-label="Close panel"
        @click="close"
      />
    </div>

    <div v-if="sources.length === 0" class="flex flex-1 items-center justify-center p-4">
      <p class="text-center text-sm text-(--ui-text-muted)">
        Sources will appear here as the assistant responds.
      </p>
    </div>

    <UScrollArea v-else class="flex-1">
      <div class="space-y-1 p-3">
        <div
          v-for="source in sources"
          :key="source.id"
          class="rounded-lg p-3 transition-colors hover:bg-(--ui-bg-elevated)"
        >
          <div class="flex items-start gap-2">
            <UBadge
              :label="source.id"
              color="primary"
              variant="subtle"
              size="xs"
              class="mt-0.5 shrink-0"
            />
            <div class="min-w-0">
              <a
                :href="source.url"
                target="_blank"
                rel="noopener noreferrer"
                class="text-sm font-medium text-(--ui-text-highlighted) hover:text-(--ui-primary) hover:underline"
              >
                {{ source.title }}
              </a>
              <p class="mt-1 text-xs leading-relaxed text-(--ui-text-muted)">
                {{ source.snippet }}
              </p>
            </div>
          </div>
        </div>
      </div>
    </UScrollArea>
  </aside>
</template>
