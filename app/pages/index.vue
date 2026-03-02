<script setup lang="ts">
const { messages, status, input, retrievedSources, sendMessage, stop, reload } = useChat()
const { isOpen: contextPanelOpen } = useContextPanel()

function copyMessage(text: string) {
  navigator.clipboard.writeText(text)
}
</script>

<template>
  <div class="flex h-[calc(100vh-45px)]">
    <!-- Main chat area -->
    <div class="flex min-w-0 flex-1 flex-col">
      <UChatMessages
        :messages="messages"
        :status="status"
        :user="{
          side: 'right',
          variant: 'soft',
          avatar: { icon: 'i-lucide-user' }
        }"
        :assistant="{
          side: 'left',
          variant: 'naked',
          avatar: { icon: 'i-lucide-book-open' },
          actions: [
            {
              label: 'Copy',
              icon: 'i-lucide-copy',
              color: 'neutral' as const,
              variant: 'ghost' as const,
              size: 'xs' as const,
              onClick: (_e: MouseEvent, msg: any) => copyMessage(msg.parts?.[0]?.text || '')
            }
          ]
        }"
        class="flex-1"
      >
        <template #content="{ message }">
          <template v-for="(part, index) in message.parts" :key="`${message.id}-${part.type}-${index}`">
            <MDC
              v-if="part.type === 'text' && message.role === 'assistant'"
              :value="part.text"
              :cache-key="`${message.id}-${index}`"
              class="prose prose-sm dark:prose-invert max-w-none *:first:mt-0 *:last:mb-0"
            />
            <p v-else-if="part.type === 'text'" class="whitespace-pre-wrap">
              {{ part.text }}
            </p>

            <!-- Uploaded document card -->
            <div
              v-else-if="part.type === 'document'"
              class="rounded-lg border border-(--ui-border) bg-(--ui-bg-elevated) p-3"
            >
              <div class="flex items-center gap-2">
                <UIcon name="i-lucide-file-text" class="size-4 shrink-0 text-(--ui-primary)" />
                <span class="truncate text-sm font-medium text-(--ui-text-highlighted)">
                  {{ part.filename }}
                </span>
                <UBadge
                  v-if="part.pageCount"
                  :label="`${part.pageCount} page${part.pageCount !== 1 ? 's' : ''}`"
                  color="neutral"
                  variant="subtle"
                  size="xs"
                />
              </div>
              <p class="mt-2 line-clamp-3 text-xs leading-relaxed text-(--ui-text-muted)">
                {{ part.preview }}
              </p>
            </div>
          </template>

          <!-- Citation references -->
          <div
            v-if="message.role === 'assistant' && message.metadata?.citations?.length"
            class="mt-3 flex flex-wrap items-center gap-1"
          >
            <span class="text-xs text-(--ui-text-dimmed)">Sources:</span>
            <CitationRef
              v-for="citation in message.metadata.citations"
              :key="citation.id"
              :citation="citation"
            />
          </div>
        </template>

        <template #indicator>
          <div class="flex items-center gap-2 px-4 py-2">
            <UIcon name="i-lucide-loader" class="size-4 animate-spin text-(--ui-text-muted)" />
            <span class="text-sm text-(--ui-text-muted)">Searching MDN docs...</span>
          </div>
        </template>
      </UChatMessages>

      <!-- Prompt area -->
      <div class="border-t border-(--ui-border) p-4">
        <div class="mx-auto max-w-3xl">
          <UChatPrompt
            v-model="input"
            placeholder="Ask about MDN docs..."
            variant="subtle"
            autofocus
            @submit="sendMessage"
          >
            <template #trailing>
              <UChatPromptSubmit
                :status="status"
                @stop="stop"
                @reload="reload"
              />
            </template>

            <template #footer>
              <div class="flex items-center justify-between px-1 text-xs text-(--ui-text-dimmed)">
                <span>
                  <kbd class="rounded border border-(--ui-border) px-1 py-0.5 font-mono text-[10px]">Enter</kbd>
                  to send
                  <span class="mx-1">·</span>
                  <kbd class="rounded border border-(--ui-border) px-1 py-0.5 font-mono text-[10px]">Shift+Enter</kbd>
                  new line
                </span>
              </div>
            </template>
          </UChatPrompt>
        </div>
      </div>
    </div>

    <!-- Context panel -->
    <ContextPanel
      v-if="contextPanelOpen"
      :sources="retrievedSources"
    />
  </div>
</template>
