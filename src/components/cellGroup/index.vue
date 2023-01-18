<template>
    <view class="wux-class wux-cell-group">
        <view class="wux-cell-group__hd" v-if="title">{{ title }}</view>
        <view class="wux-cell-group__bd">
            <slot></slot>
        </view>
        <view class="wux-cell-group__ft" v-if="label">{{ label }}</view>
    </view>
</template>

<script>
export default {
    data() {
        return {};
    },
    externalClasses: ['wux-class'],
    relations: {
        '../cell/index': {
            type: 'child',

            linked() {
                this.updateIsLastElement('../cell/index');
            },

            linkChanged() {
                this.updateIsLastElement('../cell/index');
            },

            unlinked() {
                this.updateIsLastElement('../cell/index');
            }
        }
    },
    props: {
        title: {
            type: String,
            default: ''
        },
        label: {
            type: String,
            default: ''
        }
    },
    methods: {
        updateIsLastElement() {
            const elements = this.getRelationNodes('../cell/index');

            if (elements.length > 0) {
                const lastIndex = elements.length - 1;
                elements.forEach((element, index) => {
                    element.updateIsLastElement(index === lastIndex);
                });
            }
        }
    }
};
</script>
<style>
.wux-cell-group__hd {
    padding: 30rpx 30rpx 18rpx;
    font-size: 28rpx;
    color: #888;
    width: 100%;
    box-sizing: border-box;
}

.wux-cell-group__bd {
    position: relative;
    background-color: #fff;
}

.wux-cell-group__bd:after {
    content: ' ';
    position: absolute;
    top: 0;
    left: 0;
    width: 200%;
    height: 200%;
    -webkit-transform: scale(0.5);
    transform: scale(0.5);
    -webkit-transform-origin: 0 0;
    transform-origin: 0 0;
    pointer-events: none;
    box-sizing: border-box;
    border: 0 solid #d9d9d9;
    border-top-width: 2rpx;
    border-bottom-width: 2rpx;
}

.wux-cell-group__ft {
    padding: 18rpx 30rpx 30rpx;
    font-size: 28rpx;
    color: #888;
}
</style>
