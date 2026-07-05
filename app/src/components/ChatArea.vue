<script setup lang="ts">
import { ref, nextTick } from 'vue';
import type { Message } from '../types';
import MessageBubble from './MessageBubble.vue';

defineProps<{
  title: string;
  messages: Message[];
  isTyping: boolean;
}>();

const scrollEl = ref<HTMLElement | null>(null);

function scrollToBottom() {
  nextTick(() => {
    requestAnimationFrame(() => {
      if (scrollEl.value) scrollEl.value.scrollTop = scrollEl.value.scrollHeight;
    });
  });
}

defineExpose({ scrollToBottom });
</script>

<template>
  <div class="chat-header">
    <div class="chat-title">{{ title }}</div>
    <div class="model-badge">
      <div class="model-dot"></div>
      <div class="model-label">はなちゃ 2.0</div>
    </div>
  </div>

  <div class="scroll-area" ref="scrollEl">
    <div class="message-column">
      <MessageBubble v-for="(msg, i) in messages" :key="i" :message="msg" />

      <div v-if="isTyping" class="typing-row">
        <div class="typing-bubble">
          <div class="typing-dot" style="animation-delay: 0s"></div>
          <div class="typing-dot" style="animation-delay: 0.15s"></div>
          <div class="typing-dot" style="animation-delay: 0.3s"></div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.chat-header {
  padding: 16px 28px;
  border-bottom: 1px solid #e5e5e5;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.chat-title {
  font-family: 'Fredoka', sans-serif;
  font-weight: 600;
  font-size: 16.5px;
}

.model-badge {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 6px 12px;
  border-radius: 20px;
  background: #eaf0fc;
  border: 1px solid #d6e2f7;
}

.model-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: #3b6bda;
}

.model-label {
  font-size: 12.5px;
  font-weight: 700;
  color: #3b6bda;
}

.scroll-area {
  flex: 1;
  overflow-y: auto;
  padding: 24px 0;
}

.message-column {
  max-width: 720px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 20px;
  padding: 0 28px;
}

.typing-row {
  display: flex;
  align-items: center;
}

.typing-bubble {
  background: #fff;
  border: 1px solid #e5e5e5;
  border-radius: 18px 18px 18px 4px;
  padding: 14px 18px;
  display: flex;
  gap: 5px;
}

.typing-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: #3b6bda;
  animation: typingBounce 1.1s infinite;
}
</style>
