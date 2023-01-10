<template>
    <view class="container">
        <view class="title">请填写您在快递网点开通的账号信息</view>
        <view class="content">
            <view class="info">
                <text class="lable">快递公司</text>
				<view class="info-right">
					<picker @change="bindPickerChange" :disabled="oldList && oldList.electronicAccount ? true : false" class="companyPicker" range-key="expressName" :value="companyIndex" :range="companyList">
					  <view class="right-content">
						  <view class="picker" :class="form.expressName ? '' : 'placeholder32'">{{form.expressName ? form.expressName : '请选择快递公司'}}</view>
						  <image class="right-icon" src="/pagesPackage/static/image/icn_dropdown.png"></image>
					  </view>

					</picker>
				</view>

<!--                <input class="input" placeholder="请输入快递公司" placeholder-class="placeholder32" :value="list.expressName" disabled />
 -->            </view>
			<view class="info" v-if="form.expressNo==='SF'">
				<text class="lable">月结号</text>
				<view class="info-right">
					<input
						:password="true"
						class="input"
						:disabled="oldList && oldList.electronicAccount ? true : false"
						placeholder="请输入顺丰月结号"
						v-model="form.companyId"
						placeholder-class="placeholder32"
					/>
				</view>
			</view>
            <view class="info" v-else>
                <text class="lable">账号名称</text>
				<view class="info-right">
					<input
					    class="input"
					    :disabled="oldList && oldList.electronicAccount ? true : false"
					    :placeholder="placeholderText"
					    placeholder-class="placeholder32"
					    v-model="form.companyId"
					    @confirm="findSite"
					    confirm-type="done"
					/>
				</view>
                
            </view>
            <view class="info" v-if="form.expressNo==='ZTO'">
                <text class="lable">网 点</text>
				<view class="info-right" flex-end>
					<view @tap="findSite" :disabled="oldList && oldList.electronicAccount ? true : false" :class="'sitePicker ' + (siteName ? '' : 'placeholder32')">
					    {{ siteName ? siteName + '(' + siteCode + ')' : '请选择网点' }}
					</view>
					<image class="right-icon" src="/pagesPackage/static/image/icn_dropdown.png"></image>
				</view>

                <!-- <picker bindchange="bindPickerChange" class="sitePicker" range-key="siteName" value="{{siteIndex}}" range="{{siteList}}">
        <view class="picker {{siteIndex!==null ? '' : 'placeholder32'}}">{{siteIndex!==null ? siteList[siteIndex].siteName + '(' + siteList[siteIndex].siteCode + ')' : '请选择网点'}}</view>
      </picker> -->
            </view>
			<view class="info" v-if="form.expressNo==='ST'">
                <text class="lable">网 点</text>
				<view class="info-right flex-end">
					<input
					    class="input"
					    :disabled="oldList && oldList.electronicAccount ? true : false"
					    placeholder="请输入网点"
					    placeholder-class="placeholder32"
					    v-model="form.siteName"
					/>
				</view>
            </view>
            <view class="info" v-if="form.expressNo!=='ZJS' && form.expressNo!=='EMS' && form.expressNo!=='SF'">
                <text class="lable">账号密码</text>
				<view class="info-right">
					<input
					    class="input"
					    :password="true"
					    :disabled="oldList && oldList.electronicAccount ? true : false"
					    placeholder="请输入面单账号密码"
					    v-model="form.interSecrest"
					    placeholder-class="placeholder32"
					/>
				</view>
            </view>
        </view>
        <view class="prompt">
            <view>温馨提示：</view>
            <view>1.如果您是普通散户，就不需要维护账号可直接打单。</view>
            <view>2.如果您是大客户，需要维护电子面单账号，账号名称就是大客户号。</view>
			<view>3.快递管家无法验证除中通外其他物流公司账号密码的正确性，建议保存后，使用该账号打印一个快递单进行验证。</view>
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
			companyList: list,
			placeholderText: '请输入合作网点提供的面单账号',
            form: {
				expressNo: '',
				expressName: '',
				interSecrest: '',
				companyId: '',
				siteCode: '',
				orderType: 1,
				source: ''
			},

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
            value: '',
			companyIndex: null,
			source: ''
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
		this.source = options.source || ''
        if (options.eList) {
            var eList = JSON.parse(options.eList);
			const index = this.companyList.findIndex(item => item.expressNo === eList.expressCode)
			if (index !== -1) {
				this.companyIndex = index
			}
            let listData = { expressName: eList.companyName,expressNo: eList.expressCode, companyId: eList.electronicAccount, interSecrest: '********' };
            if (eList.expressCode === 'ZTO') {
            	listData.siteCode = eList.siteCode
				this.siteCode = eList.siteCode
				this.siteName = eList.siteName
            }
			this.setData({
                oldList: eList,
                form: listData
            });
			if (eList.expressCode === 'ST') {
				this.form.siteName = eList.siteName
			}
			console.log(this.form)
        }
    },
    methods: {
        showSite: function () {
            this.showTk = true
        },

        closeTk: function () {
            this.showTk = false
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
                'form.siteCode': siteList.length > 0 ? this.siteList[index].siteCode : '',
				'form.siteName': siteList.length > 0 ? this.siteList[index].siteName : '',
                siteName: siteList.length > 0 ? this.siteList[index].siteName : '',
                siteCode: siteList.length > 0 ? this.siteList[index].siteCode : '',
                showTk: false
            });
            console.log(this.form);
        },

        saveData: function () {
            if (this.oldList && this.oldList.electronicAccount) {
                uni.navigateBack({
                    delta: 1
                });
                return;
            }

            var list = this.form;
			if (!list.companyId) {
				if (list.expressNo === 'SF') {
					showToast('请输入顺丰月结号', this.circle);
					return;
				} else if (list.expressNo === 'ZJS') {
					showToast('请输入EMS大客户号', this.circle);
					return;
				} else {
					showToast('请输入电子面单账号', this.circle);
					return;
				}
			}
			if ((list.expressNo === 'ZTO') && !list.siteCode) {
			    showToast('请选择合作网点', this.circle);
			    return;
			}
			if ((list.expressNo === 'ST') && !list.siteName) {
			    showToast('请输入合作网点', this.circle);
			    return;
			}
			if ((list.expressNo !== 'SF' && list.expressNo !== 'ZJS' && list.expressNo !== 'EMS') && !list.interSecrest) {
			    showToast('请输入账号密码', this.circle);
			    return;
			}
			if (list.expressNo === 'SF') {
				this.form.interSecrest = list.companyId
			}
			this.form.source = this.source
            // if (list.expressName !== '顺丰' && !list.companyId) {
            //     showToast('请输入电子面单账号', this.circle);
            //     return;
            // }

            // if (list.expressName !== '顺丰' && !list.siteCode) {
            //     showToast('请选择合作网点', this.circle);
            //     return;
            // }

            // if (list.expressName !== '顺丰' && !list.interSecrest) {
            //     showToast('请输入账号密码', this.circle);
            //     return;
            // }

            // if (list.expressName === '顺丰' && !list.interSecrest) {
            //     showToast('请输入账号密码', this.circle);
            //     return;
            // }

            // let param = list;
            // list;
            // param.expressName === '宅急送' || list;

            // if (param.expressName === 'EMS') {
            //     list;
            //     param.expressName += '快递';
            // }

            // param.id = this.oldList.sheetId || list.id;
            this.addFace(this.form); // if (this.oldList.expressCode) {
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
            //     confirmColor: "#0659EE",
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
			uni.showLoading()
			const res = await saveorUpdatelectronicInfoNew(param);
			uni.hideLoading()
            // if (app.globalData.store.getters.grayMap && app.globalData.store.getters.grayMap.miniElectronic) {
            //     res = await saveorUpdatelectronicInfoNew(param);
            // } else {
            //     res = await saveorUpdatelectronicInfo(param);
            // }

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
                    confirmColor: '#0659EE'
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
			if (!this.form.companyId) {
				uni.showToast({
				    title: '请先填写电子面单',
				    icon: 'none',
				    mask: true
				});
				return
			}
			if (this.form.expressNo !== 'ZTO' && this.form.expressNo !== 'ST') return
            if (this.oldList && this.oldList.electronicAccount) {
                return;
            }

            const res = await queryElectronicSiteInfo({
                companyId: this.form.companyId
            });
			console.log(res)
            try {
                if (res.status) {
                    this.$nextTick(() => {
                        this.setData({
                            siteList: res.result || [],
                            siteIndex: null,
                            siteName: '',
                            siteCode: '',
                            'form.siteCode': '',
							'form.siteName': '',
                        });
						this.showTk = true
						console.log(this.siteList)
						console.log(this.showTk)
                    });
                    return;
                }

                uni.showModal({
                    title: '',
                    content: res.message,
                    showCancel: false,
                    cancelColor: '#333333',
                    confirmColor: '#0659EE'
                });
            } catch (e) {
                console.log('获取电子面单网点失败：', e);
            }
        },

        // 选择快递公司
        bindPickerChange: function (e) {
            console.log('picker发送选择改变，携带值为', e.detail.value);
            this.setData({
                companyIndex: e.detail.value,
                'form.expressNo': this.companyList[e.detail.value].expressNo,
				'form.expressName': this.companyList[e.detail.value].expressName
            });
			if (this.companyList[e.detail.value].expressNo === 'EMS') {
				this.placeholderText = '请输入EMS大客户号'
				
			} else if (this.companyList[e.detail.value].expressNo === 'ZJS') {
				this.placeholderText = '请输入合作网点提供的大客户号'
				
			} else {
				this.placeholderText = '请输入合作网点提供的面单账号'
			}
			this.form.interSecrest = ''
			this.form.companyId = ''
			this.form.siteCode = ''
			this.form.siteName = ''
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
<style lang="scss" scoped>
.logo {
    display: block;
    width: 132rpx;
    height: 132rpx;
    margin: 65rpx auto 20rpx;
}
.sitePicker {
    font-size: 28rpx;
    font-weight: 500;
    color: #333333;
    box-sizing: border-box;
    display: inline-block;
    vertical-align: middle;
}
.title {
    font-size: 24rpx;
    color: #333333;
    padding: 20rpx;
}
.content {
    margin: 0 20rpx;
    background-color: #ffffff;
	border-radius: 16rpx;
}
.info {
    position: relative;
	display: flex;
	align-items: center;
	justify-content: space-between;
    padding: 37rpx 30rpx;
    border-top: 1rpx solid #d9d9d9;
}
.info:nth-child(1) {
    border-top: none;
}
/deep/.placeholder32 {
	font-size: 26rpx !important;
	font-weight: normal !important;
	color: #999999 !important;
}
.info-right {
	display: flex;
	align-items: center;
	.right-content {
		display: flex;
		align-items: center;
	}

	.picker {
		font-size: 28rpx;
		font-weight: bold;
		color: #333333;
		
	}
	.right-icon {
		width: 36rpx;
		height: 36rpx;
	}
}
.input {
    width: 500rpx;
    height: 100%;
    font-size: 28rpx;
    box-sizing: border-box;
    display: inline-block;
    vertical-align: middle;
	text-align: right;
	font-weight: bold
}

.lable {
    font-size: 28rpx;
	font-weight: 400;
	color: #333333;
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
    padding: 20rpx 0 45rpx;
}

.btn {
    width: 650rpx;
    border: none;
    margin: 0 auto;
	height: 80rpx;
	line-height: 80rpx;
}

.prompt {
    font-size: 24rpx;
    color: #999;
    margin-top: 26rpx;
    padding: 0 20rpx;
	line-height: 32rpx;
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
    border-bottom: 1rpx solid rgba(0, 0, 0, 0.1);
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
