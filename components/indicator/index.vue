<template>
    <block>
        <view v-if="type === 'snake'" :class="'wuss-class ' + (text ? 'flex-content' : '')">
            <view :class="'wuss-activity-indicator animation-snake ' + animationClass" :style="animationStyles" />
            <view class="wuss-activity-indicator-text" v-if="text" :style="textStyle">
                {{ text }}
            </view>
        </view>

        <view v-if="type === 'diffusion'" :class="'wuss-class ' + (text ? 'flex-content' : '')">
            <view :class="'wuss-activity-indicator animation-diffusion ' + animationClass" :style="animationStyles" />
            <view class="wuss-activity-indicator-text" v-if="text" :style="textStyle">
                {{ text }}
            </view>
        </view>

        <view v-if="type === 'catapult'" :class="'wuss-class ' + (text ? 'flex-content' : '')">
            <view :class="'wuss-activity-indicator animation-catapult ' + animationClass">
                <view :style="animationStyles" />
                <view :style="animationStyles" />
                <view :style="animationStyles" />
                <view :style="animationStyles" />
                <view :style="animationStyles" />
            </view>
            <view class="wuss-activity-indicator-text" v-if="text" :style="textStyle">
                {{ text }}
            </view>
        </view>

        <view v-if="type === 'ball'" :class="'wuss-class ' + (text ? 'flex-content' : '')">
            <view :class="'wuss-activity-indicator animation-ball ' + animationClass">
                <view :style="animationStyles" />
                <view :style="animationStyles" />
                <view :style="animationStyles" />
            </view>
            <view class="wuss-activity-indicator-text" v-if="text" :style="textStyle">
                {{ text }}
            </view>
        </view>
    </block>
</template>

<script>
export default {
    data() {
        return {
            animationStyles: '',
            animationClass: '',
            textStyle: ''
        };
    },
    externalClasses: ['wuss-class', 'wuss-activity-indicator'],
    /**
     * 组件的属性列表
     * @param {string} size 指示器的大小,分别为[small/default/larger]
     * @param {string} color 动画的颜色
     * @param {string} type 动画类型，可选参数为[snake/diffusion/ball/catapult]
     * @param {string} text 附加的文本内容
     * @param {string} textStyles 附加的文本内容样式
     */
    props: {
        size: {
            type: String,
            default: 'default'
        },
        color: {
            type: String,
            default: 'rgb(252, 145, 83)'
        },
        type: {
            type: String,
            default: 'snake'
        },
        text: {
            type: String,
            default: ''
        },
        textStyles: {
            type: String,
            default: ''
        }
    },
    methods: {
        initAnimation() {
            const { color } = this;
            const size = this.size.toLowerCase();
            const type = this.type.toLowerCase();
            let animationStyles = '';
            let animationClass = '';

            switch (type) {
                case 'snake':
                    animationStyles += ` border: 2px solid ${color};background: transparent;border-bottom-color: transparent;`;
                    break;

                case 'diffusion':
                    animationStyles += ` background: ${color};`;
                    break;

                case 'ball':
                    animationStyles += ` background: ${color};`;
                    break;

                case 'catapult':
                    animationStyles += ` background: ${color};`;
                    break;

                default:
                    break;
            }

            animationClass += ` animation-${type}-size-${size}`;
            this.setData({
                animationStyles,
                animationClass
            });
        }
    },
    mounted: function () {
        this.initAnimation();
    },
    watch: {
        size: {
            handler: function (val) {
                this.initAnimation();
            },

            immediate: true
        },

        color: {
            handler: function (val) {
                this.initAnimation();
            },

            immediate: true
        },

        type: {
            handler: function (val) {
                this.initAnimation();
            },

            immediate: true
        }
    }
};
</script>
<style>
@keyframes Snake {
    0% {
        -webkit-transform: rotate(0);
    }

    50% {
        -webkit-transform: rotate(180deg);
    }

    100% {
        -webkit-transform: rotate(360deg);
    }
}

@-webkit-keyframes Snake {
    0% {
        -webkit-transform: rotate(0);
    }

    50% {
        -webkit-transform: rotate(180deg);
    }

    100% {
        -webkit-transform: rotate(360deg);
    }
}

.animation-snake {
    border-radius: 50%;
    border: 2px #fff solid;
    border-bottom-color: transparent;
    background: transparent;
    animation: Snake 1s 0.23s linear infinite;
    -webkit-animation: Snake 1s 0.23s linear infinite;
}

.animation-snake-size-small {
    width: 20px;
    height: 20px;
}

.animation-snake-size-default {
    width: 30px;
    height: 30px;
}

.animation-snake-size-larger {
    width: 45px;
    height: 45px;
}

@keyframes diffusion {
    0% {
        -webkit-transform: scale(0.1);
        opacity: 1;
    }

    50% {
        -webkit-transform: scale(1);
        opacity: 0.5;
    }

    100% {
        -webkit-transform: scale(1.5);
        opacity: 0.1;
    }
}

@-webkit-keyframes diffusion {
    0% {
        -webkit-transform: scale(0.1);
        opacity: 1;
    }

    50% {
        -webkit-transform: scale(1);
        opacity: 0.5;
    }

    100% {
        -webkit-transform: scale(1.5);
        opacity: 0.1;
    }
}

.animation-diffusion {
    border-radius: 50%;
    background: #fff;
    animation: diffusion 1s 0.23s linear infinite;
    -webkit-animation: diffusion 1s 0.23s linear infinite;
}

.animation-diffusion-size-small {
    width: 30px;
    height: 30px;
}

.animation-diffusion-size-default {
    width: 40px;
    height: 40px;
}

.animation-diffusion-size-larger {
    width: 55px;
    height: 55px;
}

@keyframes ball {
    0% {
        -webkit-transform: scale(1);
        opacity: 1;
    }

    50% {
        -webkit-transform: scale(0.5);
        opacity: 0.5;
    }

    100% {
        -webkit-transform: scale(1);
        opacity: 1;
    }
}

@-webkit-keyframes ball {
    0% {
        -webkit-transform: scale(1);
        opacity: 1;
    }

    50% {
        -webkit-transform: scale(0.5);
        opacity: 0.5;
    }

    100% {
        -webkit-transform: scale(1);
        opacity: 1;
    }
}

.animation-ball {
    display: block;
    white-space: nowrap;
}

.animation-ball > view {
    display: inline-block;
    width: 20px;
    height: 20px;
    background: #fff;
    border-radius: 50%;
}

.animation-ball view:nth-child(1) {
    animation: ball 1s -0.5s linear infinite;
    -webkit-animation: ball 1s -0.5s linear infinite;
}

.animation-ball view:nth-child(2) {
    animation: ball 1s -0.25s linear infinite;
    -webkit-animation: ball 1s -0.25s linear infinite;
}

.animation-ball view:nth-child(3) {
    animation: ball 1s 0s linear infinite;
    -webkit-animation: ball 1s 0s linear infinite;
}

.animation-ball-size-small > view {
    width: 20px;
    height: 20px;
}

.animation-ball-size-default > view {
    width: 30px;
    height: 30px;
}

.animation-ball-size-larger > view {
    width: 45px;
    height: 45px;
}

@keyframes catapult {
    0% {
        -webkit-transform: scale(1, 0.3);
    }

    100% {
        -webkit-transform: scale(1, 1);
    }
}

@-webkit-keyframes catapult {
    0% {
        -webkit-transform: scale(1, 0.3);
    }

    100% {
        -webkit-transform: scale(1, 1);
    }
}

.animation-catapult {
    display: block;
    white-space: nowrap;
}

.animation-catapult > view {
    width: 5px;
    height: 35px;
    background: #fff;
    border-radius: 2px;
    margin-right: 4px;
    display: inline-block;
}

.animation-catapult view:last-child {
    margin-right: 0;
}

.animation-catapult view:nth-child(1) {
    animation: catapult 0.5s -0.3s ease-in-out infinite alternate;
    -webkit-animation: catapult 0.5s -0.3s ease-in-out infinite alternate;
}

.animation-catapult view:nth-child(2) {
    animation: catapult 0.5s -0.25s ease-in-out infinite alternate;
    -webkit-animation: catapult 0.5s -0.25s ease-in-out infinite alternate;
}

.animation-catapult view:nth-child(3) {
    animation: catapult 0.5s -0.2s ease-in-out infinite alternate;
    -webkit-animation: catapult 0.5s -0.2s ease-in-out infinite alternate;
}

.animation-catapult view:nth-child(4) {
    animation: catapult 0.5s -0.1s ease-in-out infinite alternate;
    -webkit-animation: catapult 0.5s -0.1s ease-in-out infinite alternate;
}

.animation-catapult view:nth-child(5) {
    animation: catapult 0.5s 0s ease-in-out infinite alternate;
    -webkit-animation: catapult 0.5s 0s ease-in-out infinite alternate;
}

.animation-catapult-size-small > view {
    width: 3px;
    height: 25px;
}

.animation-catapult-size-default > view {
    width: 5px;
    height: 35px;
}

.animation-catapult-size-larger > view {
    width: 8px;
    height: 48px;
}

.flex-content {
    display: flex;
    flex-direction: row;
    flex-wrap: nowrap;
    align-items: center;
}

.flex-content .wuss-activity-indicator-text {
    margin-left: 10px;
}

.wuss-activity-indicator {
    width: 45px;
    height: 45px;
}

.wuss-activity-indicator-text {
    font-size: 16px;
    color: rgb(153, 153, 153);
}
</style>
