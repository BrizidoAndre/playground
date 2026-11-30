import {onMounted, onUnmounted, ref} from "vue";

export function useMouse() {
    const x = ref(0)
    const y = ref(0)

    const mousemove = (event) => {
        x.value = event.pageX
        y.value = event.pageY
    }
    onMounted(() => {
        window.addEventListener('mousemove', mousemove);
    })
    onUnmounted(() => {
        window.removeEventListener('mousemove', mousemove);
    })
    return {x, y}
}