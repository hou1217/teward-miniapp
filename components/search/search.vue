<template>
    <block>
        <view class="container">
            <view :style="'width: ' + (focus ? 616 : 716) + 'rpx;'" class="search-bar">
                <icon type="search" size="10" class="search" @tap="onSearch" />
                <input
                    :value="value"
                    :placeholder="plcaeholder"
                    placeholder-class="search-place-holder"
                    confirm-type="search"
                    :focus="focus"
                    @focus="onFocus"
                    @input="onInput"
                    @confirm="onSearch"
                />
                <icon v-if="value" type="clear" size="10" class="clear" @tap="onClear" />
            </view>
            <text v-if="focus" class="cancel" @tap="onCancel">取消</text>
        </view>
        <view class="shade" v-if="focus" @tap="onCancel" @touchmove="catchtouchmove"></view>
    </block>
</template>

<script>
export default {
    data() {
        return {
            focus: false,
            windowHeight: 0
        };
    },
    props: {
        /**
         * 搜索框默认值
         */
        value: {
            type: String,
            default: ''
        },
        plcaeholder: {
            type: String,
            default: '搜索'
        }
    },
    /**
     * 生命周期函数，可以为函数，或一个在 methods 段中定义的方法名
     */
    beforeMount: function () {
        const systemInfo = uni.getSystemInfoSync();
        this.setData({
            value: this.value,
            windowHeight: systemInfo.screenHeight
        });
    },
    methods: {
        /**
         * 点击搜索
         */
        onSearch: function () {
            this.setData({
                focus: false
            });
            this.$emit('search', {
                detail: {
                    value: this.value
                }
            });
        },

        /**
         * 监听搜索框输入
         */
        onInput: function (e) {
            this.setData({
                value: e.detail.value
            });
        },

        /**
         * 搜索框获取焦点
         */
        onFocus: function () {
            this.setData({
                focus: true
            });
        },

        /**
         * 清空搜索框输入
         */
        onClear: function () {
            this.setData({
                value: ''
            });
            this.$emit('cancel', {
                detail: {
                    value: this.value
                }
            });
        },

        /**
         * 取消搜索
         */
        onCancel: function () {
            this.setData({
                focus: false
            });
        },

        /**
         * 阻止滑动
         */
        catchtouchmove: function () {
            return;
        }
    },
    watch: {
        value: {
            handler: function (newVal, oldVal, changedPath) {
                this.setData({
                    value: newVal
                });
            },

            immediate: true
        }
    }
};
</script>
<style>
.container {
    margin: 11rpx 17rpx;
    display: flex;
    align-items: center;
    justify-content: space-between;
}

.search-bar {
    background: #fff;
    height: 66rpx;
    display: flex;
    align-items: center;
    border-radius: 10rpx;
}

.search {
    padding: 16rpx 20rpx;
}

input {
    flex-grow: 1;
    color: #333;
    font-size: 28rpx;
    line-height: 34rpx;
}

.clear {
    padding: 16rpx 20rpx;
}

.search-place-holder {
    font-size: 26rpx;
    color: #999;
    line-height: 34rpx;
}

.cancel {
    color: #0699EE;
    font-size: 28rpx;
    line-height: 34rpx;
    padding: 20rpx;
}

.shade {
    position: fixed;
    top: 88rpx;
    left: 0;
    bottom: 0;
    width: 100%;
    height: calc(100% - 88rpx);
    background: #000;
    opacity: 0.5;
    z-index: 1000;
}
</style>
