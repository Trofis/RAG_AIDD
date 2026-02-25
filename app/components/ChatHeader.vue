<script setup lang="ts">
const { clearChat } = useChat()
const { isOpen: contextPanelOpen, toggle: toggleContextPanel } = useContextPanel()
</script>

<template>
  <header class="sticky top-0 z-50 flex items-center justify-between border-b border-(--ui-border) bg-(--ui-bg)/80 px-4 py-2.5 backdrop-blur-sm">
    <div class="flex items-center gap-2">
      <UIcon name="i-lucide-book-open" class="size-5 text-(--ui-primary)" />
      <h1 class="text-base font-semibold tracking-tight">MDN Chat</h1>
    </div>

    <div class="flex items-center gap-1">
      <UTooltip text="New Chat">
        <UButton
          icon="i-lucide-plus"
          color="neutral"
          variant="ghost"
          size="sm"
          aria-label="New Chat"
          @click="clearChat"
        />
      </UTooltip>

      <UTooltip :text="contextPanelOpen ? 'Hide Sources' : 'Show Sources'">
        <UButton
          icon="i-lucide-panel-right"
          color="neutral"
          :variant="contextPanelOpen ? 'subtle' : 'ghost'"
          size="sm"
          aria-label="Toggle context panel"
          @click="toggleContextPanel"
        />
      </UTooltip>

      <UColorModeButton />
    </div>
  </header>
</template>
