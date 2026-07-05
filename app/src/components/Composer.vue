<script setup lang="ts">
import { computed, ref, nextTick } from 'vue';
import type { Attachment } from '../types';
import { iconForFile } from '../utils/parseSegments';

const props = defineProps<{
  modelValue: string;
  stagedAttachments: Attachment[];
  isRecording: boolean;
}>();

const emit = defineEmits<{
  'update:modelValue': [value: string];
  send: [];
  addAttachments: [attachments: Attachment[]];
  removeAttachment: [index: number];
  toggleRecording: [];
}>();

const textareaEl = ref<HTMLTextAreaElement | null>(null);
const fileInputEl = ref<HTMLInputElement | null>(null);

const sendDisabled = computed(() => !props.modelValue.trim() && props.stagedAttachments.length === 0);

function resizeTextarea() {
  nextTick(() => {
    if (!textareaEl.value) return;
    textareaEl.value.style.height = 'auto';
    textareaEl.value.style.height = Math.min(textareaEl.value.scrollHeight, 160) + 'px';
  });
}

function handleInput(e: Event) {
  emit('update:modelValue', (e.target as HTMLTextAreaElement).value);
  resizeTextarea();
}

function handleKeyDown(e: KeyboardEvent) {
  if (e.key === 'Enter' && !e.shiftKey) {
    e.preventDefault();
    if (!sendDisabled.value) emit('send');
  }
}

function triggerFilePicker() {
  fileInputEl.value?.click();
}

function handleFileChange(e: Event) {
  const files = Array.from((e.target as HTMLInputElement).files || []);
  if (files.length === 0) return;
  const newAtts: Attachment[] = files.map((f) => ({ name: f.name, icon: iconForFile(f.name) }));
  emit('addAttachments', newAtts);
  (e.target as HTMLInputElement).value = '';
}

defineExpose({ resetHeight: () => resizeTextarea() });
</script>

<template>
  <div v-if="stagedAttachments.length > 0" class="staged-attachments">
    <div v-for="(att, i) in stagedAttachments" :key="i" class="staged-chip">
      <span>{{ att.icon }}</span>
      <span class="staged-name">{{ att.name }}</span>
      <button class="remove-btn" @click="emit('removeAttachment', i)">×</button>
    </div>
  </div>

  <div class="composer-bar">
    <input
      ref="fileInputEl"
      type="file"
      multiple
      style="display: none"
      @change="handleFileChange"
    />
    <button class="icon-btn attach-btn" title="ファイルを添付" @click="triggerFilePicker">📎</button>

    <textarea
      ref="textareaEl"
      class="composer-input"
      :value="modelValue"
      placeholder="はなちゃにメッセージを送る…"
      rows="1"
      @input="handleInput"
      @keydown="handleKeyDown"
    ></textarea>

    <button
      class="icon-btn mic-btn"
      :class="{ recording: isRecording }"
      title="音声入力"
      @click="emit('toggleRecording')"
    >
      🎙️
    </button>

    <button
      class="icon-btn send-btn"
      :class="{ disabled: sendDisabled }"
      :disabled="sendDisabled"
      title="送信"
      @click="emit('send')"
    >
      ➤
    </button>
  </div>
</template>

<style scoped>
.staged-attachments {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 10px;
}

.staged-chip {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 7px 10px 7px 12px;
  background: #fff;
  border: 1px solid #e3d5bf;
  border-radius: 10px;
  font-size: 13px;
  font-weight: 600;
}

.staged-name {
  max-width: 140px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.remove-btn {
  border: none;
  background: none;
  cursor: pointer;
  color: #a8988a;
  font-size: 15px;
  font-weight: 700;
  padding: 0 2px;
  line-height: 1;
}

.composer-bar {
  display: flex;
  align-items: flex-end;
  gap: 10px;
  background: #fff;
  border: 1.5px solid #dcdcdc;
  border-radius: 22px;
  padding: 8px 10px 8px 16px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.04);
}

.icon-btn {
  border: none;
  width: 36px;
  height: 36px;
  border-radius: 50%;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  margin-bottom: 2px;
}

.attach-btn {
  background: #f0f0f0;
  font-size: 16px;
}

.attach-btn:hover {
  background: #e2e2e2;
}

.composer-input {
  flex: 1;
  border: none;
  outline: none;
  resize: none;
  font-family: 'Nunito', sans-serif;
  font-size: 15px;
  line-height: 1.5;
  padding: 8px 2px;
  max-height: 160px;
  background: transparent;
  color: #1e1e1e;
}

.mic-btn {
  background: #f0f0f0;
  color: #1e1e1e;
  font-size: 15px;
}

.mic-btn.recording {
  background: #3b6bda;
  color: #fff;
  animation: recPulse 1.4s infinite;
}

.send-btn {
  background: #3b6bda;
  color: #fff;
  font-size: 14px;
  cursor: pointer;
  opacity: 1;
}

.send-btn.disabled {
  background: #dcdcdc;
  cursor: default;
  opacity: 0.6;
}
</style>
