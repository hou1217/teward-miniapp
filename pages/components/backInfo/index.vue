<template>
    <!-- 退件信息组件 -->
    <view class="template-container">
        <!-- 运单号 复制按钮 查看物流 -->
        <view class="top-container">
            <view class="top-apart-container">
                <view class="code-title">{{ code }}</view>
                <image src="/static/images/express/copy.png" class="copy-image" @tap.stop.prevent="_copyAction"></image>
            </view>
            <view class="top-apart-container" @tap="onCheckExpressInfo">
                <view class="check-info">查看物流</view>
                <image src="/static/pages/images/right-arrow.png" class="arrow-image"></image>
            </view>
        </view>
        <!-- 类型、备注、时间 -->
        <view class="bottom-container">
            <view class="info-container">
                <view class="record-info">退回类型：{{ backTypeDesc }}</view>
                <view class="record-info">备注信息：{{ mark }}</view>
                <view class="record-info">发起时间：{{ beginTime }}</view>
            </view>
            <view class="status-container">
                <view
                    :class="
                        'record-status ' +
                        (status == '1' ? 'record-status-dealing' : status == '2' ? 'record-status-success' : cancelInterceptors == 1 ? 'cancle-success' : 'record-status-fail')
                    "
                >
                    {{ status == '1' ? '处理中' : status == '2' ? '已退回' : cancelInterceptors == 1 ? '取消拦截成功' : '退回失败' }}
                </view>

                <button class="action-btn" v-if="cancelInterceptors != 1" @tap="onCancleBack">取消拦截</button>
            </view>
        </view>
    </view>
</template>

<script>
export default {
    data() {
        return {};
    },
    /**
     * 组件的属性列表
     */
    props: {
		item: {
			type: Object,
			default: {}
		},
        // 订单号
        code: {
            type: String,
            default: ''
        },
        // 退回类型描述
        backTypeDesc: {
            type: String,
            default: ''
        },
        // 备注信息
        mark: {
            type: String,
            default: ''
        },
        // 发起时间
        beginTime: {
            type: String,
            default: ''
        },
        // 状态 1:处理中 2:已退回 3:退回失败
        status: {
            type: String,
            default: ''
        },
        //取消拦截状态：0 ：无，1: 取消成功，2:取消失败
        cancelInterceptors: {
            type: Number,
            default: 0
        }
    },
    /**
     * 组件的方法列表
     */
    methods: {
        // 拷贝
        _copyAction(e) {
            if (!this.code || this.code.length == 0) {
                return;
            } // 单号拷贝到粘贴板

            uni.setClipboardData({
                data: this.code
            });
        },

        // 查看物流信息
        onCheckExpressInfo(e) {
            console.log(this.item); // 参数为运单号

            const item = this.item;
            this.$emit('checkExpressInfo', {
                detail: {
                    item: item
                }
            });
        },

        //取消拦截
        onCancleBack(e) {
            const code = this.code;
            this.$emit('cancleBack', {
                detail: {
                    code: code
                }
            });
        }
    }
};
</script>
<style>
.template-container {
    background-color: #fff;
}

.top-container {
    border-bottom: 1rpx solid #cccccc;
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 24rpx 24rpx;
}

.top-apart-container {
    display: flex;
    align-items: center;
    justify-content: center;
}

.code-title {
    font-size: 30rpx;
    color: #333333;
}

.copy-image {
    width: 30rpx;
    height: 30rpx;
    margin-left: 20rpx;
}

.arrow-image {
    width: 14rpx;
    height: 24rpx;
}

.check-info {
    color: #666666;
    font-size: 28rpx;
    margin-right: 15rpx;
}

.right-arrow-image {
    margin-right: 0rpx;
}

.bottom-container {
    padding: 24rpx 24rpx;
    display: flex;
    justify-content: space-between;
}

.info-container {
    max-width: 78vw;
}

.status-container {
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    align-items: flex-end;
}

.record-status {
    /* padding-top: 20rpx; */
    font-size: 30rpx;
}

.record-info {
    color: #666666;
    font-size: 28rpx;
}

.record-status-dealing {
    color: #0699EE;
}

.record-status-success {
    color: #333333;
}

.record-status-fail {
    color: #ff7e00;
}

.cancle-success {
    color: #0699EE;
}

.action-btn {
    width: 160rpx;
    height: 50rpx;
    line-height: 50rpx;
    padding: 0;
    font-size: 28rpx;
    border: 2rpx solid #999;
    border-radius: 8rpx;
    color: #666666;
    float: right;
    background-color: #fff;
}

.action-btn::after {
    display: none;
}
</style>
