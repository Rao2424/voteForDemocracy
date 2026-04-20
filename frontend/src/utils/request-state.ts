import { computed, ref } from 'vue';

const pendingRequests = ref(0);

export function beginRequest(): void {
  pendingRequests.value += 1;
}

export function endRequest(): void {
  pendingRequests.value = Math.max(0, pendingRequests.value - 1);
}

export function useRequestBusy() {
  return computed(() => pendingRequests.value > 0);
}

export function usePendingRequestCount() {
  return computed(() => pendingRequests.value);
}
