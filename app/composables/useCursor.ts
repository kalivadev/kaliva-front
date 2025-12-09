import { ref } from 'vue';

export type CursorVariant = 'default' | 'project';

// Singleton state to mimic React Context behavior
const variant = ref<CursorVariant>('default');

export const useCursor = () => {
  const setVariant = (newVariant: CursorVariant) => {
    variant.value = newVariant;
  };

  return {
    variant,
    setVariant
  };
};
