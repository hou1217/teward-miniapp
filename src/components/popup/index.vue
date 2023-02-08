<template>
    <block>
        <view v-if="overlay" :class="'overlay-class van-popup__overlay ' + (customClass==='pop-important' ? customClass : '') + (show ? ' van-popup--show' : '')" :style="overlayStyle" @tap="onClickOverlay" />
        <view :style="borderStyle" :class="'custom-class van-popup ' + (borderClass ? borderClass : '') + ' ' + (customClass ? customClass : '') + (position ? ' van-popup--' + position : '') + ' ' + (show ? 'van-popup--show' : '')">
            <slot />
        </view>
    </block>
</template>

<script>
export default {
    data() {
        return {};
    },
    externalClasses: ['custom-class', 'overlay-class'],
	/**
	 * 生命周期函数，可以为函数，或一个在 methods 段中定义的方法名
	 */
	beforeMount: function () {
	    console.log(this.customClass)
	},
    props: {
		borderStyle: String,
        show: Boolean,
		borderClass: String,
		customClass: String,
        overlayStyle: String,
        overlay: {
            type: Boolean,
            default: true
        },
        closeOnClickOverlay: {
            type: Boolean,
            default: true
        },
        position: {
            type: String,
            default: 'center'
        }
    },
    methods: {
        onClickOverlay() {
            this.$emit('click-overlay');

            if (this.closeOnClickOverlay) {
                this.$emit('close');
            }
        }
    }
};
</script>
<style scoped>
	.pop-bottom-border-radius {
		border-radius: 16rpx 16rpx 0 0;
	}
	.pop-border-radius {
		border-radius: 16rpx;
	}
	.pop-important {
		z-index: 1000 !important;
	}
.van-popup {
    top: 40%;
    left: 50%;
    z-index: 999;
    max-height: 100%;
    overflow-y: auto;
    box-sizing: border-box;
    background-color: #fff;
    -webkit-overflow-scrolling: touch;
    -webkit-transform: translate3d(-50%, -50%, 0);
    transform: translate3d(-50%, -50%, 0);
}
.popup {
    background: rgba(0, 0, 0, 0) !important;
}
.van-popup,
.van-popup__overlay {
    display: none;
    position: fixed;
    -webkit-animation: van-fade-in 0.3s ease;
    animation: van-fade-in 0.3s ease;
}

.van-popup__overlay {
    width: 100%;
    height: 100%;
    top: 0;
    left: 0;
    z-index: 999;
    background-color: rgba(0, 0, 0, 0.5);
}

.van-popup--top {
    width: 100%;
    top: 0;
    right: auto;
    bottom: auto;
    left: 50%;
    -webkit-transform: translate3d(-50%, 0, 0);
    transform: translate3d(-50%, 0, 0);
    -webkit-animation-name: van-popup-top;
    animation-name: van-popup-top;
}
.datePicker {
	top: 216rpx;
}
.sync-popup {
    width: 560rpx;
    border-radius: 8px;
    top: calc(50% - 220rpx) !important;
}

.van-popup--right {
    top: 50%;
    right: 0;
    bottom: auto;
    left: auto;
    -webkit-transform: translate3d(0, -50%, 0);
    transform: translate3d(0, -50%, 0);
    -webkit-animation-name: van-popup-right;
    animation-name: van-popup-right;
}

.van-popup--bottom {
    width: 100%;
    top: auto;
    bottom: 0;
    right: auto;
    left: 50%;
    -webkit-transform: translate3d(-50%, 0, 0);
    transform: translate3d(-50%, 0, 0);
    -webkit-animation-name: van-popup-bottom;
    animation-name: van-popup-bottom;
    z-index: 999;
}

.van-popup--left {
    top: 50%;
    right: auto;
    bottom: auto;
    left: 0;
    -webkit-transform: translate3d(0, -50%, 0);
    transform: translate3d(0, -50%, 0);
    -webkit-animation-name: van-popup-left;
    animation-name: van-popup-left;
}

.van-popup--show {
    display: block;
}

@-webkit-keyframes van-popup-top {
    from {
        -webkit-transform: translate3d(-50%, -100%, 0);
        transform: translate3d(-50%, -100%, 0);
    }
}

@keyframes van-popup-top {
    from {
        -webkit-transform: translate3d(-50%, -100%, 0);
        transform: translate3d(-50%, -100%, 0);
    }
}

@-webkit-keyframes van-popup-bottom {
    from {
        -webkit-transform: translate3d(-50%, 100%, 0);
        transform: translate3d(-50%, 100%, 0);
    }
}

@keyframes van-popup-bottom {
    from {
        -webkit-transform: translate3d(-50%, 100%, 0);
        transform: translate3d(-50%, 100%, 0);
    }
}

@-webkit-keyframes van-popup-left {
    from {
        -webkit-transform: translate3d(-100%, -50%, 0);
        transform: translate3d(-100%, -50%, 0);
    }
}

@keyframes van-popup-left {
    from {
        -webkit-transform: translate3d(-100%, -50%, 0);
        transform: translate3d(-100%, -50%, 0);
    }
}

@-webkit-keyframes van-popup-right {
    from {
        -webkit-transform: translate3d(100%, -50%, 0);
        transform: translate3d(100%, -50%, 0);
    }
}

@keyframes van-popup-right {
    from {
        -webkit-transform: translate3d(100%, -50%, 0);
        transform: translate3d(100%, -50%, 0);
    }
}

@-webkit-keyframes van-fade-in {
    from {
        opacity: 0;
    }

    to {
        opacity: 1;
    }
}

@keyframes van-fade-in {
    from {
        opacity: 0;
    }

    to {
        opacity: 1;
    }
}
</style>
