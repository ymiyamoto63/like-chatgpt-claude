<script setup lang="ts">
import { computed, nextTick, onMounted, reactive, ref } from 'vue';
import Sidebar from './components/Sidebar.vue';
import ChatArea from './components/ChatArea.vue';
import Composer from './components/Composer.vue';
import { SAMPLE_CONVERSATIONS, CANNED_REPLIES } from './data/sampleConversations';
import type { Attachment, Conversation } from './types';

const conversations = reactive<Conversation[]>(
  SAMPLE_CONVERSATIONS.map((c) => ({ ...c, messages: c.messages.map((m) => ({ ...m })) })),
);
const activeId = ref('c1');
const input = ref('');
const stagedAttachments = reactive<Attachment[]>([]);
const isRecording = ref(false);
const isTyping = ref(false);
let replyIndex = 0;

const chatAreaRef = ref<InstanceType<typeof ChatArea> | null>(null);
const composerRef = ref<InstanceType<typeof Composer> | null>(null);

const activeConversation = computed(
  () => conversations.find((c) => c.id === activeId.value) || conversations[0],
);

function scrollToBottom() {
  chatAreaRef.value?.scrollToBottom();
}

function selectConversation(id: string) {
  activeId.value = id;
  isTyping.value = false;
  scrollToBottom();
}

function newConversation() {
  const id = 'c' + Date.now();
  conversations.unshift({ id, title: '新しいチャット', messages: [] });
  activeId.value = id;
  input.value = '';
  stagedAttachments.splice(0, stagedAttachments.length);
}

function addAttachments(newAtts: Attachment[]) {
  stagedAttachments.push(...newAtts);
}

function removeAttachment(index: number) {
  stagedAttachments.splice(index, 1);
}

function toggleRecording() {
  isRecording.value = !isRecording.value;
}

function sendMessage() {
  const trimmed = input.value.trim();
  if (!trimmed && stagedAttachments.length === 0) return;

  const conv = activeConversation.value;
  if (!conv) return;

  if (conv.messages.length === 0 && trimmed) {
    conv.title = trimmed.slice(0, 20);
  }
  conv.messages.push({ role: 'user', content: trimmed, attachments: [...stagedAttachments] });

  input.value = '';
  stagedAttachments.splice(0, stagedAttachments.length);
  isTyping.value = true;

  nextTick(() => {
    composerRef.value?.resetHeight();
    scrollToBottom();
  });

  const delay = 900 + Math.random() * 700;
  setTimeout(() => {
    const reply = CANNED_REPLIES[replyIndex % CANNED_REPLIES.length];
    replyIndex += 1;
    isTyping.value = false;
    conv.messages.push({ role: 'assistant', content: reply, attachments: [] });
    nextTick(scrollToBottom);
  }, delay);
}

onMounted(() => {
  scrollToBottom();
});
</script>

<template>
  <div class="app-shell">
    <Sidebar :conversations="conversations" :active-id="activeId" @select="selectConversation" @new="newConversation" />

    <div class="main-panel">
      <ChatArea
        ref="chatAreaRef"
        :title="activeConversation ? activeConversation.title : '新しいチャット'"
        :messages="activeConversation ? activeConversation.messages : []"
        :is-typing="isTyping"
      />

      <div class="composer-panel">
        <div class="composer-inner">
          <Composer
            ref="composerRef"
            v-model="input"
            :staged-attachments="stagedAttachments"
            :is-recording="isRecording"
            @send="sendMessage"
            @add-attachments="addAttachments"
            @remove-attachment="removeAttachment"
            @toggle-recording="toggleRecording"
          />
          <div class="disclaimer">はなちゃは間違えることがあります。重要な情報は確認しましょう。</div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.app-shell {
  display: flex;
  width: 100%;
  height: 100vh;
  background: #f7f7f7;
  font-family: 'Nunito', sans-serif;
  color: #1e1e1e;
  overflow: hidden;
}

.main-panel {
  flex: 1;
  display: flex;
  flex-direction: column;
  height: 100%;
  min-width: 0;
}

.composer-panel {
  padding: 16px 28px 22px 28px;
}

.composer-inner {
  max-width: 720px;
  margin: 0 auto;
}

.disclaimer {
  text-align: center;
  font-size: 11.5px;
  color: #a8a8a8;
  margin-top: 10px;
}
</style>
