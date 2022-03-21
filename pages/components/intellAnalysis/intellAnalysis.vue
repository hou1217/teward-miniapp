<template>
    <view :class="edit ? 'container' : '_container'">
        <view class="order" v-if="!isHidden">
            <view class="title">
                智能填写地址
                <text v-if="!edit">（最多10条）</text>
            </view>
            <view class="addr-textarea">
                <textarea
                    class="textarea"
                    maxlength="400"
                    cursor-spacing="140"
                    @input="onInput"
                    :value="addrValue"
                    :placeholder="'请粘贴文本，例：张三，15312345688，湖北省武汉市汉江区新区123号' + (!edit ? '（多个地址请用；隔开）' : '')"
                >
        <view v-if="addrValue" class="addr-empty1" @tap="onEmpty">清空内容</view>
      </textarea
                >
                <view v-if="addrValue" class="addr" @tap="intellAnalysis">智能解析</view>
            </view>
        </view>
        <!-- 解释 -->
        <view class="explain" id="1" @tap.stop.prevent="onExplain">
            <view class="dot">?</view>
            地址识别说明和示例
        </view>

        <view class="_explain" v-if="!hidden">
            <view class="mask" id="2" @tap.stop.prevent="onExplain"></view>
            <view class="explain_cont">
                <view class="title">
                    地址识别说明和示例
                    <image class="close" src="/static/pages/images/close.png" id="2" @tap.stop.prevent="onExplain"></image>
                </view>
                <view class="temp">
                    <view class="_dot">1</view>
                    <view class="cont">复制地址信息到系统粘贴板中</view>
                </view>
                <image class="img" src="https://fscdn.zto.com/fs1/M00/F8/64/wKhBFV3TgvWAHjffAAA_nX7J0Sg771.jpg"></image>
                <view class="temp">
                    <view class="_dot">2</view>
                    <view class="cont">打开中通快递管家小程序，在寄快递和新建地址时，粘贴到输入框会自动识别地址，无需再手动输入。</view>
                </view>
            </view>
        </view>
    </view>
</template>

<script>
import { parseAddress } from '../../../utils/service';
import regeneratorRuntime from '../../../libs/regenerator';
import { showToast, showModal } from '../../../utils/util';
const app = getApp();
export default {
    data() {
        return {
            addrValue: '',
            hidden: true,
            isHidden: false,
            list: []
        };
    },
    props: {
        edit: {
            type: Boolean,
            default: true
        }
    },
    methods: {
        onExplain: function (e) {
            const id = parseInt(e.currentTarget.id);
            this.setData({
                hidden: id === 1 ? false : true,
                isHidden: id === 1 ? true : false
            });
        },
        // 获取智能填写的收件地址
        onInput: function (e) {
            const addrValue = e.detail.value;
            this.setData({
                addrValue: addrValue
            });
        },
        // 清空智能填写内容
        onEmpty: function () {
            this.setData({
                addrValue: ''
            });
        },
        // 智能解析
        intellAnalysis: async function () {
            const that = this;
            const param = {
                address: that.addrValue.replace('；', ';')
            }; // 智能解析

            try {
                const res = await parseAddress(param);

                if (res.status) {
                    const array = res.result;

                    if (this.edit) {
                        this.setData({
                            list: array[0]
                        });
                        this.$emit('list');
                        return;
                    }

                    let list = [];
                    array.forEach(function (item, index) {
                        if (index === 10) {
                            showToast('默认展示前10条', this.circle);
                            return;
                        }

                        const temp = item.address;
                        list.push({
                            name: item.name,
                            mobile: item.phone,
                            province: temp.province,
                            city: temp.city,
                            country: temp.county,
                            addr: temp.detail,
                            packageTotal: 1,
                            goodsType: '物品',
                            buyerMessage: '',
                            isDefault: temp.isDefault ? '1' : '2'
                        });
                    });
                    app.globalData.recInfo = app.globalData.recInfo.concat(list); // 最多添加10个收件人地址

                    if (app.globalData.recInfo.length > 10) {
                        showToast('默认展示前10条', this.circle);
                        app.globalData.recInfo = app.globalData.recInfo.slice(0, 10);
                    }

                    this.$emit('list');
                    return;
                }

                showModal('智能解析失败,请重新输入');
            } catch (e) {
                console.log('智能解析失败：', e);
            }
        }
    }
};
</script>
<style>
.container {
    margin: 50rpx 30rpx 0 30rpx;
}
._container {
    margin-top: 20rpx;
}
.order {
    position: relative;
    padding: 20rpx 30rpx 0 30rpx;
    background-color: #fff;
}
.title {
    padding-bottom: 20rpx;
    font-size: 28rpx;
    color: #333333;
    border-bottom: 1px solid #e6e6e6;
}
.addr-textarea {
    position: relative;
    padding: 30rpx 30rpx 0 30rpx;
    border-radius: 12rpx;
    z-index: 1 !important;
}
.textarea {
    position: relative;
    width: 100%;
    height: 116rpx;
    padding-bottom: 40rpx;
    font-size: 26rpx;
    color: #333333;
    z-index: 1 !important;
}
.addr {
    padding: 26rpx 0;
    font-size: 28rpx;
    color: #0f92f4;
    text-align: center;
    border-top: 1px solid #e6e6e6;
}
.addr-empty1 {
    position: absolute;
    bottom: 5rpx;
    right: 0;
    color: #0f92f4;
}

.explain {
    width: 260rpx;
    height: 40rpx;
    line-height: 40rpx;
    margin: 30rpx auto;
    text-align: center;
    color: #ff9515;
    font-size: 24rpx;
}
.dot {
    display: inline-block;
    width: 26rpx;
    height: 26rpx;
    line-height: 24rpx;
    text-align: center;
    border: 1px solid #ff9515;
    border-radius: 50%;
    margin-right: 10rpx;
}
.explain_cont {
    position: fixed;
    top: 50%;
    left: 50%;
    z-index: 30;
    width: 554rpx;
    height: 690rpx;
    margin: -345rpx 0 0 -277rpx;
    background-color: #fff;
    border-radius: 10rpx;
    padding: 30rpx 50rpx;
    box-sizing: border-box;
}
.explain_cont .title {
    position: relative;
    font-size: 32rpx;
    color: #333;
    text-align: center;
    margin-bottom: 40rpx;
}
.explain_cont .close {
    position: absolute;
    right: 0;
    top: 0;
    width: 21rpx;
    height: 23rpx;
}
.explain_cont .temp {
    width: 100%;
    font-size: 28rpx;
}
.explain_cont ._dot {
    width: 36rpx;
    height: 36rpx;
    line-height: 36rpx;
    text-align: center;
    margin-right: 20rpx;
    border-radius: 50%;
    background-color: #3b95fa;
    color: #fff;
}
.explain_cont .cont {
    width: calc(100% - 56rpx);
    line-height: 40rpx;
}
.explain_cont ._dot,
.explain_cont .cont {
    display: inline-block;
    vertical-align: top;
}
.explain_cont .img {
    display: block;
    width: 380rpx;
    height: 220rpx;
    margin: 30rpx auto 50rpx;
}
.mask {
    position: fixed;
    top: 0;
    right: 0;
    bottom: 0;
    left: 0;
    z-index: 10;
    width: 100%;
    height: 100%;
    background-color: #000;
    opacity: 0.5;
}
</style>
