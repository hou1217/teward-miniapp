<template>
    <block>
        <button
            :class="'wux-class wux-cell ' + (isLast ? 'wux-cell--last' : '') + ' ' + (disabled ? 'wux-cell--disabled' : '')"
            :disabled="disabled"
            :open-type="openType"
            :hover-class="!disabled ? hoverClass : 'none'"
            :hover-stop-propagation="hoverStopPropagation"
            :hover-start-time="hoverStartTime"
            :hover-stay-time="hoverStayTime"
            :lang="lang"
            @getuserinfo="bindgetuserinfo"
            :session-from="sessionFrom"
            :send-message-title="sendMessageTitle"
            :send-message-path="sendMessagePath"
            :send-message-img="sendMessageImg"
            :show-message-card="showMessageCard"
            @contact="bindcontact"
            @getphonenumber="bindgetphonenumber"
            :app-parameter="appParameter"
            @error="onError"
            @opensetting="bindopensetting"
            @tap="onTap"
        >
            <view class="wux-cell__hd">
                <block v-if="thumb">
                    <image class="wux-cell__thumb" :src="thumb" />
                </block>
                <block v-else>
                    <slot name="header"></slot>
                </block>
            </view>
            <view class="wux-cell__bd">
                <view v-if="title" class="wux-cell__text">{{ title }}</view>
                <view v-if="label" class="wux-cell__desc">{{ label }}</view>
                <slot></slot>
            </view>
            <view class="wux-cell__ft">
                <block v-if="extra">{{ extra }}</block>
                <block v-else>
                    <slot name="footer"></slot>
                </block>
            </view>
        </button>
    </block>
</template>

<script>
export default {
    data() {
        return {
            isLast: false
        };
    },
    externalClasses: ['wux-class'],
    options: {
        multipleSlots: true
    },
    relations: {
        '../cellGroup/index': {
            type: 'parent'
        }
    },
    props: {
        disabled: {
            type: Boolean,
            default: false
        },
        openType: {
            type: String,
            default: ''
        },
        hoverClass: {
            type: String,
            default: 'wux-cell--hover'
        },
        hoverStopPropagation: {
            type: Boolean,
            default: false
        },
        hoverStartTime: {
            type: Number,
            default: 20
        },
        hoverStayTime: {
            type: Number,
            default: 70
        },
        lang: {
            type: String,
            default: 'en'
        },
        sessionFrom: {
            type: String,
            default: ''
        },
        sendMessageTitle: {
            type: String,
            default: ''
        },
        sendMessagePath: {
            type: String,
            default: ''
        },
        sendMessageImg: {
            type: String,
            default: ''
        },
        showMessageCard: {
            type: Boolean,
            default: false
        },
        appParameter: {
            type: String,
            default: ''
        },
        thumb: {
            type: String,
            default: ''
        },
        title: {
            type: String,
            default: ''
        },
        label: {
            type: String,
            default: ''
        },
        extra: {
            type: String,
            default: ''
        },
        isLink: {
            type: Boolean,
            default: false
        },
        openType: {
            type: String,
            default: 'navigateTo'
        },
        url: {
            type: String,
            default: ''
        },
        delta: {
            type: Number,
            default: 1
        }
    },
    methods: {
        onTap() {
            if (!this.disabled) {
                this.$emit('click');
                this.linkTo();
            }
        },

        bindgetuserinfo(e) {
            this.$emit('getuserinfo', {
                detail: e.detail
            });
        },

        bindcontact(e) {
            this.$emit('contact', {
                detail: e.detail
            });
        },

        bindgetphonenumber(e) {
            this.$emit('getphonenumber', {
                detail: e.detail
            });
        },

        bindopensetting(e) {
            this.$emit('opensetting', {
                detail: e.detail
            });
        },

        onError(e) {
            this.$emit('error', {
                detail: e.detail
            });
        },

        linkTo() {
            const { url, isLink, openType, delta, title } = this;
            const navigate = ['navigateTo', 'redirectTo', 'switchTab', 'navigateBack', 'reLaunch'];

            if (title === '退出登录') {
                if (!app.globalData.store.getters.mobile) {
                    uni.showToast({
                        title: '您还没有登录',
                        icon: 'none',
                        mask: true
                    });
                    return;
                }

                this.$emit('cancelUserBind');
                return;
            } // openType 属性可选值为 navigateTo、redirectTo、switchTab、navigateBack、reLaunch

            if (!isLink || !url || !navigate.includes(openType)) {
                return false;
            } else if (openType === 'navigateBack') {
                return uni[openType].call(wx, {
                    delta
                });
            } else {
                return uni[openType].call(wx, {
                    url
                });
            }
        },

        updateIsLastElement(isLast) {
            this.setData({
                isLast
            });
        }
    }
};
</script>
<style>
.wux-cell {
    margin: 0;
    border-radius: 0;
    color: inherit;
    background: transparent;
    font-size: inherit;
    line-height: inherit;
    text-align: inherit;
    padding: 24rpx 30rpx;
    position: relative;
    display: -webkit-box;
    display: -webkit-flex;
    display: flex;
    -webkit-box-align: center;
    -webkit-align-items: center;
    align-items: center;
    background: #fff;
}

.wux-cell:after {
    position: static;
    top: auto;
    left: auto;
    width: auto;
    height: auto;
    border: none;
    border-radius: 0;
    -webkit-transform: none;
    transform: none;
    -webkit-transform-origin: 0 0;
    transform-origin: 0 0;
}

.wux-cell:after {
    content: ' ';
    position: absolute;
    left: 0;
    bottom: 0;
    right: 0;
    height: 2rpx;
    border-bottom: 2rpx solid #d9d9d9;
    color: #d9d9d9;
    -webkit-transform-origin: 0 100%;
    transform-origin: 0 100%;
    -webkit-transform: scaleY(0.5);
    transform: scaleY(0.5);
    left: 30rpx;
}

.wux-cell--last:after {
    display: none;
}

.wux-cell--hover {
    background-color: #ececec;
}

.wux-cell--disabled {
    opacity: 0.3;
}

.wux-cell__thumb {
    display: block;
    width: 40rpx;
    height: 40rpx;
    margin-right: 10rpx;
}

.wux-cell__bd {
    -webkit-box-flex: 1;
    -webkit-flex: 1;
    flex: 1;
}

.wux-cell__text {
    text-align: left;
}

.wux-cell__desc {
    text-align: left;
    line-height: 1.2;
    font-size: 24rpx;
    color: #808080;
}

.wux-cell__ft {
    text-align: right;
    color: #808080;
}

.wux-cell--access .wux-cell__ft {
    padding-right: 26rpx;
    position: relative;
}

.wux-cell--access .wux-cell__ft:after {
    content: ' ';
    display: inline-block;
    height: 12rpx;
    width: 12rpx;
    border-width: 4rpx 4rpx 0 0;
    border-color: #999;
    border-style: solid;
    -webkit-transform: matrix(0.71, 0.71, -0.71, 0.71, 0, 0);
    transform: matrix(0.71, 0.71, -0.71, 0.71, 0, 0);
    position: relative;
    top: -4rpx;
    position: absolute;
    top: 50%;
    margin-top: -8rpx;
    right: 4rpx;
}
</style>
