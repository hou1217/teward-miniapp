<template>
    <view
        :class="'popover-item ' + (hasline ? 'underline' : '')"
        hover-class="popover-item-hover"
        @tap.stop.prevent="onClick"
        :style="'height:' + height + 'px;line-height:' + height + 'px;'"
    >
        <slot />
    </view>
</template>

<script>
export default {
    data() {
        return {
            // 每项的高度
            height: 40
        };
    },
    relations: {
        './popover': {
            type: 'parent'
        }
    },
    /**
     * 组件的属性列表
     */
    props: {
        // 是否有底线
        hasline: {
            type: Boolean,
            default: false
        }
    },
    /**
     * 组件的方法列表
     */
    methods: {
        onClick: function () {
            let { index } = this;
            let eventDetail = {
                index: index
            };
            let eventOption = {};
            this.$emit(
                'tap',
                {
                    detail: eventDetail
                },
                eventOption
            );
        }
    }
};
</script>
<style>
.popover-item {
    width: 100%;
    font-size: 14px;
    text-align: left;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
}
.popover-item-hover {
    background-color: #eee;
}
.underline {
    border-bottom: 1px #eee solid;
}
</style>
