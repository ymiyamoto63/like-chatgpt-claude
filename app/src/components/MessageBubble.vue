<script setup lang="ts">
import { computed } from 'vue';
import type { Message } from '../types';
import { parseSegments } from '../utils/parseSegments';

const props = defineProps<{
  message: Message;
}>();

const isUser = computed(() => props.message.role === 'user');
const segments = computed(() => parseSegments(props.message.content));
const hasAttachments = computed(() => props.message.attachments.length > 0);
</script>

<template>
  <div class="row" :class="{ 'row-user': isUser }">
    <div class="bubble" :class="isUser ? 'bubble-user' : 'bubble-assistant'">
      <template v-for="(seg, i) in segments" :key="i">
        <div v-if="seg.isCode" class="code-block">
          <div class="code-header">
            <div class="code-lang">{{ seg.lang }}</div>
          </div>
          <pre class="code-content">{{ seg.content }}</pre>
        </div>
        <div v-else class="text-segment">{{ seg.content }}</div>
      </template>

      <div v-if="hasAttachments" class="attachments">
        <div v-for="(att, i) in props.message.attachments" :key="i" class="attachment-chip">
          <span>{{ att.icon }}</span>
          <span>{{ att.name }}</span>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.row {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
}

.row-user {
  align-items: flex-end;
}

.bubble-user {
  max-width: 80%;
  background: #3b6bda;
  color: #fff;
  border-radius: 18px 18px 4px 18px;
  padding: 13px 18px;
}

.bubble-assistant {
  max-width: 85%;
  background: #fff;
  color: #1e1e1e;
  border: 1px solid #e5e5e5;
  border-radius: 18px 18px 18px 4px;
  padding: 14px 18px;
}

.text-segment {
  white-space: pre-wrap;
  font-size: 15px;
  line-height: 1.65;
}

.code-block {
  background: #232323;
  border-radius: 10px;
  margin: 6px 0;
  overflow: hidden;
}

.code-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 6px 12px;
  background: #2e2e2e;
}

.code-lang {
  font-family: 'JetBrains Mono', monospace;
  font-size: 11px;
  color: #a8a8a8;
}

.code-content {
  margin: 0;
  padding: 12px 14px;
  font-family: 'JetBrains Mono', monospace;
  font-size: 12.5px;
  line-height: 1.6;
  color: #eaeaea;
  overflow-x: auto;
  white-space: pre;
}

.attachments {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 8px;
}

.attachment-chip {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 6px 10px;
  background: rgba(255, 255, 255, 0.35);
  border-radius: 8px;
  font-size: 12.5px;
  font-weight: 600;
}
</style>
