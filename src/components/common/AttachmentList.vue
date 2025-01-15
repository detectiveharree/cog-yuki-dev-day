<template>
  <v-list dense v-if="attachments.length">
    <v-list-item v-for="file in attachments" :key="file.id" :href="file.url" target="_blank">
      <v-list-item-icon>
        <v-icon small>{{ getFileIcon(file.mimeType) }}</v-icon>
      </v-list-item-icon>
      <v-list-item-content>
        <v-list-item-title class="text-body-2">{{ file.fileName }}</v-list-item-title>
      </v-list-item-content>
    </v-list-item>
  </v-list>
  <p v-else class="text-body-2 grey--text">Geen bijlagen</p>
</template>

<script lang="ts">
import { defineComponent } from 'vue'
import type { PropType } from 'vue'
import type { Attachment } from '@/types/invoice'

export default defineComponent({
  name: 'AttachmentList',
  props: {
    attachments: { type: Array as PropType<Attachment[]>, required: true },
  },
  setup() {
    function getFileIcon(mimeType: string): string {
      if (mimeType.includes('pdf')) return 'mdi-file-pdf-box'
      if (mimeType.includes('image')) return 'mdi-file-image'
      return 'mdi-file-document'
    }
    return { getFileIcon }
  },
})
</script>
