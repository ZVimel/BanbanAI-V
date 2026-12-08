<template>
  <div class="user-container">
    <div class="header-right-user" @click="emit('clickAvatar')">
      <span class="user-avatar" :title="passportState.showNickname">{{ avatarText }}</span>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { usePassportStore } from '@renderer/stores';
import { OrganizeUtil } from '@renderer/views/nocode/utils';

const emit = defineEmits<{
  (e: 'clickAvatar'): void
}>();

const passportState = usePassportStore();
passportState.init()

const avatarText = computed(() => {
  const name = String(passportState.account?.realname || passportState.showNickname || '').trim();
  if (!name) {
    return '?';
  }
  return Array.from(name)[0].toUpperCase();
});

const organizeUtil = new OrganizeUtil();
organizeUtil.getDepartments();

</script>

<style scoped lang='scss'>
.user-container {
  position: relative;
  z-index: 1001;

  .user-avatar {
    width: 32px;
    height: 32px;
    flex: 0 0 32px;
    border-radius: 50%;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    background: var(--color-primary);
    color: var(--color-white, #fff);
    font-size: 14px;
    font-weight: 500;
    line-height: 1;
    user-select: none;
  }

  .header-right-user {
    // width: 32px;
    height: 32px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: var(--cursor-pointer);
    transition: all 0.3s;

    &:hover {
      opacity: 0.8;
    }
  }
}
</style>