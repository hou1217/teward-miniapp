<template>
    <view class="container">
        <view class="title">请填写您在快递网点开通的账号信息</view>

        <view class="content">
            <view class="info">
                <text class="lable">快递公司</text>
                <input class="input" placeholder="请输入快递公司" placeholder-class="placeholder32" :value="list.expressName" disabled />
            </view>
            <view class="info">
                <text class="lable">账号名称</text>
                <input
                    class="input"
                    :disabled="oldList && oldList.electronicAccount ? true : false"
                    placeholder="请输入合作网点提供的面单账号"
                    placeholder-class="placeholder32"
                    :value="list.companyId"
                    @input="inputcompanyId"
                    @confirm="findSite"
                    confirm-type="done"
                />
            </view>
            <view class="info">
                <text class="lable">网 点</text>
                <view @tap="findSite" :disabled="oldList && oldList.electronicAccount ? true : false" :class="'sitePicker ' + (siteName ? '' : 'placeholder32')">
                    {{ siteName ? siteName + '(' + siteCode + ')' : '请选择网点' }}
                </view>
                <!-- <picker bindchange="bindPickerChange" class="sitePicker" range-key="siteName" value="{{siteIndex}}" range="{{siteList}}">
        <view class="picker {{siteIndex!==null ? '' : 'placeholder32'}}">{{siteIndex!==null ? siteList[siteIndex].siteName + '(' + siteList[siteIndex].siteCode + ')' : '请选择网点'}}</view>
      </picker> -->
            </view>
            <view class="info">
                <text class="lable">账号密码</text>
                <input
                    class="input"
                    :password="true"
                    :disabled="oldList && oldList.electronicAccount ? true : false"
                    placeholder="请输入面单账号密码"
                    :value="list.interSecrest"
                    @input="inputinterSecret"
                    placeholder-class="placeholder32"
                />
            </view>
        </view>
        <view class="prompt">
            <view>温馨提示：</view>
            <view>1.账号和密码是快递网点给您开通来获取电子面单的账号和密钥，具体咨询合作快递网点即可。</view>
            <view>2.中通快递管家无法验证除中通外其他物流公司账户密码的正确性，建议保存后，使用该账号打印一个快递进行验证。</view>
        </view>
        <view class="btnBox">
            <button class="btn" type="primary" @tap="saveData">保存</button>
        </view>
        <view class="mask" @tap="closeTk" v-if="showTk"></view>
        <view class="mask_model" v-if="showTk">
            <view class="mask_tit">
                <view class="calcelBtn" @tap="closeTk">取消</view>
                <view class="confirmBtn" @tap="confirmSite">确定</view>
            </view>
            <view class="mask_content">
                <picker-view indicator-style="height: 50px;" style="width: 100%; height: 200px" :value="value" @change="bindChange">
                    <picker-view-column>
                        <view style="line-height: 50px; text-align: center" v-for="(item, index) in siteList" :key="item.siteList">{{ item.siteName }}({{ item.siteCode }})</view>
                    </picker-view-column>
                </picker-view>
            </view>
        </view>
    </view>
</template>

<script>
import { saveorUpdatelectronicInfo, queryElectronicSiteInfo, saveorUpdatelectronicInfoNew } from '../../../../utils/service.js';
import regeneratorRuntime from '../../../../libs/regenerator';
import { showToast } from '../../../../utils/util.js';
import { list } from '../../../../service/data.js';
const app = getApp();
export default {
    data() {
        return {
            list: list[0],

            oldList: {
                electronicAccount: ''
            },

            circle: '/static/pages/images/info_circle.png',
            siteIndex: null,
            siteList: [],
            itemShow: false,
            showTk: false,
            changeSite: [0],
            siteName: '',
            siteCode: '',
            value: ''
        };
    }
    /**
     * 生命周期函数--监听页面加载
     */,
    onLoad: function (options) {
        uni.setNavigationBarTitle({
            title: '新增电子面单账号'
        });
        console.log(options);

        if (options.eList) {
            var eList = JSON.parse(options.eList);
            let listData = { ...list[0], companyId: eList.electronicAccount, interSecrest: '********' };
            this.setData({
                oldList: eList,
                list: listData
            });
        }
    },
    methods: {
        showSite: function () {
            this.setData({
                showTk: true
            });
        },

        closeTk: function () {
            this.setData({
                showTk: false
            });
        },

        bindChange(e) {
            const val = e.detail.value;
            console.log(val);
            this.setData({
                changeSite: val
            });
        },

        confirmSite: function () {
            console.log(this.changeSite);
            var siteList = this.siteList;
            var index = this.changeSite[0];
            this.setData({
                'list.siteCode': siteList.length > 0 ? this.siteList[index].siteCode : '',
                siteName: siteList.length > 0 ? this.siteList[index].siteName : '',
                siteCode: siteList.length > 0 ? this.siteList[index].siteCode : '',
                showTk: false
            });
            console.log(this.list);
        },

        saveData: function () {
            if (this.oldList && this.oldList.electronicAccount) {
                uni.navigateBack({
                    delta: 1
                });
                return;
            }

            var list = this.list;

            if (list.expressName !== '顺丰' && !list.companyId) {
                showToast('请输入电子面单账号', this.circle);
                return;
            }

            if (list.expressName !== '顺丰' && !list.siteCode) {
                showToast('请选择合作网点', this.circle);
                return;
            }

            if (list.expressName !== '顺丰' && !list.interSecrest) {
                showToast('请输入账号密码', this.circle);
                return;
            }

            if (list.expressName === '顺丰' && !list.interSecrest) {
                showToast('请输入账号密码', this.circle);
                return;
            }

            let param = list;
            list;
            param.expressName === '宅急送' || list;

            if (param.expressName === 'EMS') {
                list;
                param.expressName += '快递';
            }

            param.id = this.oldList.sheetId || list.id;
            this.addFace(param); // if (this.oldList.expressCode) {
            //   if (list.interSecrest === '********') {
            //     wx.navigateBack({
            //       delta: 1,
            //     });
            //     return
            //   }
            //   wx.showModal({
            //     title: '温馨提示',
            //     content: '您已有该快递公司的普通电子面单，是否替换原有的电子面单账号？',
            //     cancelColor: "#333333",
            //     confirmColor: "#3B95FA",
            //     success: (res) => {
            //       if (res.confirm) {
            //         this.addFace(param)
            //       } else if (res.cancel) {
            //         // console.log('用户点击取消')
            //       }
            //     }
            //   })
            // } else {
            //   this.addFace(param)
            // }
        },

        // 新增面单账号
        addFace: async function (param) {
            let res = {};

            if (app.globalData.store.getters.grayMap && app.globalData.store.getters.grayMap.miniElectronic) {
                res = await saveorUpdatelectronicInfoNew(param);
            } else {
                res = await saveorUpdatelectronicInfo(param);
            }

            try {
                if (res.status) {
                    app.globalData.eFaceTamp = true;
                    uni.navigateBack({
                        delta: 1
                    });
                    return;
                }

                uni.showModal({
                    title: '',
                    content: res.message,
                    showCancel: false,
                    cancelColor: '#333333',
                    confirmColor: '#3B95FA'
                });
            } catch (e) {
                console.log('获取电子面单页面失败：', e);
            }
        },

        selectPicker: function (e) {
            console.log('selectPicker');
            this.findSite();
        },

        // 查询网点
        findSite: async function (e) {
            console.log(e);

            if (this.oldList && this.oldList.electronicAccount) {
                return;
            }

            const res = await queryElectronicSiteInfo({
                companyId: this.list.companyId
            });

            try {
                if (res.status) {
                    uni.nextTick(() => {
                        this.setData({
                            siteList: res.result || [],
                            siteIndex: null,
                            siteName: '',
                            siteCode: '',
                            'list.siteCode': '',
                            showTk: true
                        });
                    });
                    return;
                }

                uni.showModal({
                    title: '',
                    content: res.message,
                    showCancel: false,
                    cancelColor: '#333333',
                    confirmColor: '#3B95FA'
                });
            } catch (e) {
                console.log('获取电子面单网点失败：', e);
            }
        },

        // 选择网点
        bindPickerChange: function (e) {
            console.log('picker发送选择改变，携带值为', e.detail.value);
            this.setData({
                siteIndex: e.detail.value,
                'list.siteCode': this.siteList[e.detail.value].siteCode
            });
        },

        /**
         * 获取输入的帐号值或月结号值
         */
        inputcompanyId: function (e) {
            this.setData({
                'list.companyId': e.detail.value
            });
        },

        /**
         * 获取输入的密码值
         */
        inputinterSecret: function (e) {
            this.setData({
                'list.interSecrest': e.detail.value
            });
        }
    }
};
</script>
<style>
.logo {
    display: block;
    width: 132rpx;
    height: 132rpx;
    margin: 65rpx auto 20rpx;
}
.sitePicker {
    width: 500rpx;
    padding-left: 76rpx;
    font-size: 32rpx;
    box-sizing: border-box;
    display: inline-block;
    vertical-align: middle;
}
.title {
    font-size: 28rpx;
    color: #999999;
    margin-bottom: 26rpx;
    margin-top: 50rpx;
    padding-left: 46rpx;
}
.content {
    padding-left: 48rpx;
    background-color: #ffffff;
}
.info {
    position: relative;
    height: 100rpx;
    line-height: 100rpx;
    border-top: 1px solid #d9d9d9;
}
.info:nth-child(1) {
    border-top: none;
}

.input {
    width: 500rpx;
    height: 100%;
    line-height: 100rpx;
    padding-left: 28rpx;
    font-size: 32rpx;
    box-sizing: border-box;
    display: inline-block;
    vertical-align: middle;
}

.lable {
    font-size: 30rpx;
    vertical-align: middle;
}
.text {
    height: 60rpx;
    line-height: 60rpx;
    padding-left: 48rpx;
    font-size: 28rpx;
    color: #ff9515;
}

.btnBox {
    position: fixed;
    bottom: 0;
    left: 0;
    width: 100%;
    background: #fff;
    padding: 10rpx 0;
}

.btn {
    width: 650rpx;
    border: none;
    margin: 0 auto;
}

.prompt {
    font-size: 28rpx;
    color: #999;
    margin-top: 26rpx;
    padding: 0 46rpx;
}
/* 蒙层 */
.mask {
    position: fixed;
    left: 0;
    bottom: 0;
    width: 100%;
    height: 100%;
    background: rgba(0, 0, 0, 0.7);
    z-index: 100;
}

.mask_model {
    position: fixed;
    bottom: 0;
    left: 0;
    width: 100%;
    height: 50%;
    margin: auto;
    background: #fff;
    z-index: 101;
    box-sizing: border-box;
}

.mask_tit {
    height: 60rpx;
    display: flex;
    padding: 10rpx 20rpx;
    align-items: center;
    justify-content: space-between;
    border-bottom: 2rpx solid rgba(0, 0, 0, 0.1);
    font-size: 32rpx;
}

.mask_tit .cancelBtn {
    color: #adafaf;
    padding: 10rpx;
}
.mask_tit .confirmBtn {
    color: #0ec365;
    padding: 10rpx;
}
.mask_content {
    color: #666;
    line-height: 38rpx;
    font-size: 26rpx;
    text-align: center;
    padding: 0 35rpx;
}

.mask_content input {
    width: 580rpx;
    height: 88rpx;
    text-align: center;
    border-radius: 10rpx;
    border: 1rpx solid #d7d7d7;
}

.btn_save {
    width: 220rpx;
    height: 66rpx;
    background: rgba(252, 192, 46, 1);
    border-radius: 33rpx;
    text-align: center;
    line-height: 66rpx;
    color: #fff;
    margin: 28rpx auto 0;
    font-size: 30rpx;
}
</style>
