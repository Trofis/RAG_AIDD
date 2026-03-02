<script setup lang="ts">
const { status, clearChat, addDocument } = useChat()
const { isUploading, uploadPdf } = usePdfUpload()
const { isOpen: contextPanelOpen, toggle: toggleContextPanel } = useContextPanel()

const fileInputRef = ref<HTMLInputElement | null>(null)

function triggerFileInput() {
  fileInputRef.value?.click()
}

async function onFileSelected(event: Event) {
  const input = event.target as HTMLInputElement
  const file = input.files?.[0]
  if (!file) return

  // Reset input so the same file can be re-selected
  input.value = ''

  const result = await uploadPdf(file)
  if (result) {
    addDocument(result.filename, result.content, result.pageCount)
  }
}
</script>

<template>
  <header class="sticky top-0 z-50 flex items-center justify-between border-b border-(--ui-border) bg-(--ui-bg)/80 px-4 py-2.5 backdrop-blur-sm">
    <div class="flex items-center gap-2">
      <UIcon name="i-lucide-book-open" class="size-5 text-(--ui-primary)" />
      <h1 class="text-base font-semibold tracking-tight">MDN Chat</h1>
    </div>

    <div class="flex items-center gap-1">
      <input
        ref="fileInputRef"
        type="file"
        accept=".pdf,application/pdf"
        class="hidden"
        @change="onFileSelected"
      >

      <UTooltip text="Upload PDF">
        <UButton
          icon="i-lucide-paperclip"
          color="neutral"
          variant="ghost"
          size="sm"
          aria-label="Upload PDF"
          :loading="isUploading"
          :disabled="status !== 'ready'"
          @click="triggerFileInput"
        />
      </UTooltip>

      <UTooltip text="New Chat">
        <UButton
          icon="i-lucide-square-pen"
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
