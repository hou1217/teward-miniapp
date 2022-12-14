<template>
    <view class="wrapper" @touchmove.stop.prevent="onTouchMove">
        <i-indicator size="small" color="#0699EE" type="ball" />
    </view>
</template>

<script>
import iIndicator from '../indicator/index';
export default {
    components: {
        iIndicator
    },
    data() {
        return {};
    },
    /**
     * 组件的属性列表
     */
    props: {},
    /**
     * 组件的方法列表
     */
    methods: {
        onTouchMove() {
            return;
        }
    }
};
</script>
<style>
.wrapper {
    position: fixed;
    top: 0;
    right: 0;
    bottom: 0;
    left: 0;
    z-index: 99999;
    background: rgba(255, 255, 255, 0.7);
    display: flex;
    justify-content: center;
    align-items: center;
}
</style>
