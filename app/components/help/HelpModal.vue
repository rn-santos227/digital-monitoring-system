<template>
  <BaseModal
    :title="copy.title"
    :description="copy.description"
    size="lg"
    scroll-body
    @close="emit('close')"
  >
    <div ref="contentRoot" :class="HELP_CONTENT_CLASSES">
      <div :class="HELP_SEARCH_CLASSES">
        <BaseTextField
          v-model="searchQuery"
          type="search"
          :label="copy.searchLabel"
          :placeholder="copy.searchPlaceholder"
        />
        <BaseButton
          v-if="searchQuery"
          variant="secondary"
          @click="searchQuery = ''"
        >
          {{ HELP_CLEAR_SEARCH_LABEL }}
        </BaseButton>
      </div>

      <div v-if="sections.length" :class="HELP_CONTENT_CLASSES">
        <BaseAccordion
          v-for="(section, index) in sections"
          :key="`${kind}-${section.id}-${searchQuery.trim() ? 'search' : 'browse'}`"
          :title="section.title"
          :initially-open="Boolean(searchQuery.trim()) || index === 0"
        >
          <div :class="HELP_ARTICLES_CLASSES">
            <article
              v-for="article in section.articles"
              :key="article.id"
              :class="HELP_ARTICLE_CLASSES"
            >
              <h3 :class="HELP_ARTICLE_TITLE_CLASSES">{{ article.title }}</h3>
              <p v-for="paragraph in article.paragraphs" :key="paragraph">
                {{ paragraph }}
              </p>
              <ol v-if="article.steps?.length" :class="HELP_STEPS_CLASSES">
                <li v-for="step in article.steps" :key="step">{{ step }}</li>
              </ol>
            </article>
            <BaseButton
              v-if="section.route && kind === 'documentation'"
              variant="secondary"
              size="sm"
              @click="openPage(section.route)"
            >
              {{ HELP_OPEN_PAGE_LABEL }}
            </BaseButton>
          </div>
        </BaseAccordion>
      </div>
      <p v-else :class="HELP_EMPTY_CLASSES" role="status">{{ HELP_EMPTY_MESSAGE }}</p>
    </div>

    <template #footer>
      <div :class="HELP_FOOTER_CLASSES">
        <BaseButton variant="secondary" @click="emit('close')">{{ HELP_CLOSE_LABEL }}</BaseButton>
      </div>
    </template>
  </BaseModal>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import BaseAccordion from '~/components/ui/BaseAccordion.vue'
import BaseButton from '~/components/ui/BaseButton.vue'
import BaseModal from '~/components/ui/BaseModal.vue'
import BaseTextField from '~/components/ui/BaseTextField.vue'
import { useHelpContent } from '~/composables/useHelpContent'
import {
  HELP_CLEAR_SEARCH_LABEL,
  HELP_CLOSE_LABEL,
  HELP_EMPTY_MESSAGE,
  HELP_MODAL_COPY,
  HELP_OPEN_PAGE_LABEL,
} from '~/constants/page.constants'
import {
  HELP_ARTICLE_CLASSES,
  HELP_ARTICLE_TITLE_CLASSES,
  HELP_ARTICLES_CLASSES,
  HELP_CONTENT_CLASSES,
  HELP_EMPTY_CLASSES,
  HELP_FOOTER_CLASSES,
  HELP_SEARCH_CLASSES,
  HELP_STEPS_CLASSES,
} from '~/constants/shared.constants'
import type { HelpKind } from '~/constants/ui.constants'

const props = defineProps<{ kind: HelpKind }>()
const emit = defineEmits<{ (event: 'close'): void }>()
const copy = computed(() => HELP_MODAL_COPY[props.kind])
const { searchQuery, sections } = useHelpContent(() => props.kind)
const contentRoot = ref<HTMLElement | null>(null)
let previousFocus: HTMLElement | null = null

const onKeydown = (event: KeyboardEvent) => {
  if (event.key === 'Escape') {
    event.preventDefault()
    emit('close')
    return
  }

  if (event.key !== 'Tab') return

  const dialog = contentRoot.value?.closest('[role="dialog"]')
  const controls = dialog?.querySelectorAll<HTMLElement>(
    'button:not(:disabled), input:not(:disabled), a[href], [tabindex="0"]',
  )
  const first = controls?.[0]
  const last = controls?.[controls.length - 1]
  if (!first || !last) return

  const focusIsOutside = !dialog?.contains(document.activeElement)
  if (event.shiftKey && (document.activeElement === first || focusIsOutside)) {
    event.preventDefault()
    last.focus()
  } else if (!event.shiftKey && (document.activeElement === last || focusIsOutside)) {
    event.preventDefault()
    first.focus()
  }
}

onMounted(() => {
  previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null
  contentRoot.value?.querySelector('input')?.focus()
  document.addEventListener('keydown', onKeydown)
})

onBeforeUnmount(() => {
  document.removeEventListener('keydown', onKeydown)
  previousFocus?.focus()
})

const openPage = async (path: string) => {
  await navigateTo(path)
  emit('close')
}
</script>
