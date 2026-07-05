<script setup lang="ts">
import type { Conversation } from '../types';

const props = defineProps<{
  conversations: Conversation[];
  activeId: string;
}>();

const emit = defineEmits<{
  select: [id: string];
  new: [];
}>();

function previewFor(conv: Conversation): string {
  const lastMsg = conv.messages[conv.messages.length - 1];
  return lastMsg ? lastMsg.content.slice(0, 28).replace(/\n/g, ' ') : '新しい会話';
}
</script>

<template>
  <div class="sidebar">
    <div class="brand">
      <div class="brand-icon">
        <div class="brand-dot"></div>
      </div>
      <div class="brand-name">はなちゃ</div>
    </div>

    <div class="new-chat-wrap">
      <button class="new-chat-btn" @click="emit('new')">
        <span class="plus">+</span>
        新しいチャット
      </button>
    </div>

    <div class="conv-list">
      <button
        v-for="conv in props.conversations"
        :key="conv.id"
        class="conv-item"
        :class="{ active: conv.id === props.activeId }"
        @click="emit('select', conv.id)"
      >
        <div class="conv-title" :class="{ active: conv.id === props.activeId }">{{ conv.title }}</div>
        <div class="conv-preview">{{ previewFor(conv) }}</div>
      </button>
    </div>

    <div class="user-footer">
      <div class="avatar">田</div>
      <div class="user-name">田中 ゆき</div>
    </div>
  </div>
</template>

<style scoped>
.sidebar {
  width: 280px;
  min-width: 280px;
  background: #efefef;
  border-right: 1px solid #e0e0e0;
  display: flex;
  flex-direction: column;
  height: 100%;
}

.brand {
  padding: 18px 16px 12px 16px;
  display: flex;
  align-items: center;
  gap: 10px;
}

.brand-icon {
  width: 34px;
  height: 34px;
  border-radius: 10px;
  background: #3b6bda;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.brand-dot {
  width: 14px;
  height: 14px;
  border-radius: 50%;
  background: #fff;
}

.brand-name {
  font-family: 'Fredoka', sans-serif;
  font-weight: 600;
  font-size: 19px;
  letter-spacing: -0.3px;
}

.new-chat-wrap {
  padding: 0 12px 12px 12px;
}

.new-chat-btn {
  width: 100%;
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 11px 14px;
  border-radius: 12px;
  border: 1px solid #d5d5d5;
  background: #ffffff;
  color: #1e1e1e;
  font-family: 'Nunito', sans-serif;
  font-weight: 700;
  font-size: 14.5px;
  cursor: pointer;
}

.new-chat-btn:hover {
  background: #fff;
  border-color: #3b6bda;
}

.plus {
  font-size: 17px;
  line-height: 1;
  color: #3b6bda;
  font-weight: 700;
}

.conv-list {
  flex: 1;
  overflow-y: auto;
  padding: 4px 10px 10px 10px;
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.conv-item {
  text-align: left;
  width: 100%;
  padding: 11px 12px;
  border-radius: 10px;
  border: none;
  cursor: pointer;
  background: transparent;
  box-shadow: none;
}

.conv-item.active {
  background: #fff;
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.06);
}

.conv-title {
  font-size: 14px;
  font-weight: 600;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.conv-title.active {
  font-weight: 700;
}

.conv-preview {
  font-size: 12px;
  color: #8a8a8a;
  margin-top: 2px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.user-footer {
  padding: 14px 16px;
  border-top: 1px solid #e0e0e0;
  display: flex;
  align-items: center;
  gap: 10px;
}

.avatar {
  width: 30px;
  height: 30px;
  border-radius: 50%;
  background: #4a4a4a;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fff;
  font-size: 13px;
  font-weight: 700;
  font-family: 'Fredoka', sans-serif;
}

.user-name {
  font-size: 13.5px;
  font-weight: 600;
  color: #4a4a4a;
}
</style>
