<template>
    <block>
        <!-- pagesPackage/agentModel/applyAgent/applyAgent.wxml -->
        <view class="applyAgent">
            <!-- 申请表格 -->
            <view v-if="!isSuccess">
                <view class="pagePrompt">
                    <text>申请信息（</text>
                    <text class="redColor">*</text>
                    <text>为必填）</text>
                </view>

                <!-- 必填项 -->
                <view class="mustFillBox">
                    <view class="formItem">
                        <view class="lable">
                            <text class="redColor">*</text>
                            <text>姓名</text>
                        </view>
                        <view class="formCon">
                            <input :value="name" data-type="name" @input="handleInputValue" maxlength="10" placeholder="请输入姓名" />
                        </view>
                    </view>

                    <view class="formItem">
                        <view class="lable">
                            <text class="redColor">*</text>
                            <text>手机</text>
                        </view>
                        <view class="formCon">
                            <input :value="phone" data-type="phone" @input="handleInputValue" placeholder="请输入手机号" />
                        </view>
                    </view>

                    <view class="formItem">
                        <view class="lable">
                            <text class="redColor">*</text>
                            <text>证件类型</text>
                        </view>
                        <view class="formCon">
                            <picker mode="selector" :range="papers" range-key="name" :value="papersIndex" @change.stop.prevent="selectPaper">
                                <view class="cell">
                                    <view class="field">
                                        <input class="input" disabled placeholder-class="place-holder" placeholder="请选择证件类型" :value="papers[papersIndex].name" />
                                    </view>
                                    <image class="arrow" src="/static/pages/images/right-arrow.png" />
                                </view>
                            </picker>
                        </view>
                    </view>

                    <view class="formItem">
                        <view class="lable">
                            <text class="redColor">*</text>
                            <text>证件号码</text>
                        </view>
                        <view class="formCon">
                            <input :value="paperNumber" data-type="paperNumber" @input="handleInputValue" placeholder="请输入证件号码" />
                        </view>
                    </view>

                    <view class="formItem">
                        <view class="lable">
                            <text class="redColor">*</text>
                            <text>联系地址</text>
                        </view>
                        <view class="formCon">
                            <view class="cell">
                                <input disabled @tap.stop.prevent="selectRegion" placeholder-class="place-holder" placeholder="请选择省-市-区" :value="region" />
                                <image class="location" src="/static/pages/images/position.png" @tap.stop.prevent="location" />
                            </view>
                        </view>
                    </view>

                    <view class="formItem">
                        <view class="lable">
                            <text class="redColor">*</text>
                            <text>详细地址</text>
                        </view>
                        <view class="formCon">
                            <input :value="address" data-type="address" @input="handleInputValue" placeholder="请输入详细地址" />
                        </view>
                    </view>
                </view>

                <!-- 选填项 -->
                <view class="selectiveFilling">
                    <view class="formItem">
                        <view class="lable">公司名称</view>
                        <view class="formCon">
                            <input :value="companyName" data-type="companyName" @input="handleInputValue" placeholder="请输入公司名称" />
                        </view>
                    </view>

                    <view class="formItem">
                        <view class="lable">公司电话</view>
                        <view class="formCon">
                            <input :value="companyPhone" data-type="companyPhone" @input="handleInputValue" placeholder="请输入公司电话" />
                        </view>
                    </view>

                    <view class="formItem">
                        <view class="lable">公司地址</view>
                        <view class="formCon">
                            <view class="cell">
                                <input disabled @tap.stop.prevent="selectCompanyRegion" placeholder-class="place-holder" placeholder="请选择省-市-区" :value="companyRegion" />
                                <image class="location" src="/static/pages/images/position.png" @tap.stop.prevent="companyLocation" />
                            </view>
                        </view>
                    </view>

                    <view class="formItem">
                        <view class="lable">详细地址</view>
                        <view class="formCon">
                            <input :value="companyAddress" data-type="companyAddress" @input="handleInputValue" placeholder="请输入详细地址" />
                        </view>
                    </view>

                    <view class="formItem">
                        <view class="lable">备注</view>
                        <view class="formCon">
                            <input :value="companyRemarks" data-type="companyRemarks" @input="handleInputValue" placeholder="请输入备注" />
                        </view>
                    </view>
                </view>

                <view class="submitBtnBox">
                    <button class="submitBtn" @tap.stop.prevent="sumbmitApplyAgent">提交</button>
                </view>
            </view>

            <!-- 申请成功 -->
            <view v-if="isSuccess">
                <view class="applySuccess">
                    <image src="/static/images/express/success.png"></image>
                    <view class="successText">{{ isEdit ? '修改成功' : '申请成功' }}</view>
                    <view class="successPrompt wordWrap" v-if="!isEdit">
                        <text>恭喜您，代理关系已合作，您可以将订单提交给供货商</text>
                        <text class="blurColor">{{ supplierName }}</text>
                        <text>打印了</text>
                    </view>
                </view>

                <view class="successBtn" @tap="toIndexPage">进入中通快递管家</view>
            </view>
        </view>

        <!-- 省市区选择 -->
        <region id="region" ref="regionRef" :region-txt="region" @confirmDate="confirmRegion" />
        <!-- 省市区选择 -->

        <!-- 公司省市区选择 -->
        <region id="companyRegion" ref="companyRegionRef" :region-txt="region" @confirmDate="confirmCompanyRegion" />
        <!-- 公司省市区选择 -->
      <privacy-pop></privacy-pop>
    </block>
</template>

<script>
import region from '../../../components/region/region';
// pagesPackage/agentModel/applyAgent/applyAgent.js
import { parseAddress, addSupplierAgentRelationship, miniUpdateAgentInfo, getCustomerUserInfo } from '../../../utils/service';
import { isBlank, isMobileOrTel, validateAddress } from '../../../utils/util';
import PrivacyPop from '@/components/privacyPop/privacyPopup.vue'

const app = getApp();
export default {
    components: {
        region,
      PrivacyPop
    },
    data() {
        return {
            isSuccess: false,
            // 是否申请成功
            papers: [
                {
                    type: '01',
                    name: '居民身份证'
                },
                {
                    type: '02',
                    name: '临时居民身份证'
                },
                {
                    type: '03',
                    name: '户口簿'
                },
                {
                    type: '04',
                    name: '中国公民护照'
                },
                {
                    type: '05',
                    name: '外国公民护照'
                },
                {
                    type: '06',
                    name: '军人证'
                },
                {
                    type: '07',
                    name: '武装警察证'
                },
                {
                    type: '08',
                    name: '港澳通行证'
                },
                {
                    type: '09',
                    name: '台湾通行证'
                }
            ],
            papersIndex: 0,
            // 证件类型
            name: '',
            // 姓名
            phone: '',
            // 手机号
            paperNumber: '',
            // 证件号码
            region: '',
            // 省市区 联系地址
            province: '',
            // 省
            city: '',
            // 市
            district: '',
            // 区
            address: '',
            // 详细地址
            companyName: '',
            // 公司名称
            companyPhone: '',
            // 公司电话
            companyRegion: '',
            // 省市区 公司联系地址
            companyProvince: '',
            // 公司省
            companyCity: '',
            // 公司市
            companyDistrict: '',
            // 公司区
            companyAddress: '',
            // 公司详细地址
            companyRemarks: '',
            // 公司备注
            qrCode: null,
            // 二维码信息 142723199309112123
            isEdit: false,
            // 是否编辑
            supplierName: '',
            relationId: '' // 关系id
        };
    },
    /**
     * 生命周期函数--监听页面加载
     */
    onLoad: function (options) {
        // 获取 region 组件
        // this.region = this.$mp.page.selectComponent('#region');
        // this.companyRegion = this.$mp.page.selectComponent('#companyRegion');

        if (options.qrCode) {
            this.setData({
                qrCode: options.qrCode,
                supplierName: options.supplierName
            });
        }

        if (options.agentInfoVo) {
            const agentInfoVo = JSON.parse(options.agentInfoVo);
            const relationId = options.relationId;
            this.setData({
                papersIndex: agentInfoVo.idType - 1,
                // 证件类型
                name: agentInfoVo.userName,
                // 姓名
                phone: agentInfoVo.mobile,
                // 手机号
                paperNumber: agentInfoVo.idNumber,
                // 证件号码
                region:
                    agentInfoVo.contactProvince && agentInfoVo.contactCity && agentInfoVo.contactCounty
                        ? `${agentInfoVo.contactProvince}-${agentInfoVo.contactCity}-${agentInfoVo.contactCounty}`
                        : '请选择省-市-区',
                // 省市区 联系地址
                province: agentInfoVo.contactProvince || '',
                // 省
                city: agentInfoVo.contactCity || '',
                // 市
                district: agentInfoVo.contactCounty || '',
                // 区
                address: agentInfoVo.address,
                // 详细地址
                companyName: agentInfoVo.companyName,
                // 公司名称
                companyPhone: agentInfoVo.companyMobile,
                // 公司电话
                companyRemarks: agentInfoVo.remark || '',
                // 公司备注
                isEdit: true,
                relationId: relationId // 关系id
            });
        } else {
            let that = this;
            getCustomerUserInfo().then((res) => {
                if (res.status) {
                    const resData = res.result;

                    if (resData.realName) {
                        that.setData({
                            papersIndex: parseInt(resData.certificateType) - 1,
                            // 证件类型
                            name: resData.name,
                            // 姓名
                            phone: app.globalData.store.getters.mobile,
                            // 手机号
                            paperNumber: '',
                            // 证件号码
                            region: resData.prov && resData.city && resData.country ? `${resData.prov}-${resData.city}-${resData.country}` : '请选择省-市-区',
                            // 省市区 联系地址
                            province: resData.prov || '',
                            // 省
                            city: resData.city || '',
                            // 市
                            district: resData.country || '',
                            // 区
                            address: resData.address // 详细地址
                        });
                    }
                }
            });
        }
    },
    /**
     * 生命周期函数--监听页面显示
     */
    onShow: function () {},
    methods: {
        // 进入中通快递管家
        toIndexPage: function () {
            uni.switchTab({
                url: '/pages/index/index'
            });
        },

        // 提交代理申请
        sumbmitApplyAgent() {
            let data = this;
            let regionErrorTip = validateAddress(data.province, data.city, data.district);
            if (isBlank(data.name)) {
                uni.showToast({
                    title: '请输入姓名',
                    icon: 'none',
                    mask: true
                });
                return;
            }

            if (!isMobileOrTel(data.phone)) {
                uni.showToast({
                    title: '手机号格式有误',
                    icon: 'none',
                    mask: true
                });
                return;
            }

            if (isBlank(data.paperNumber)) {
                uni.showToast({
                    title: '请输入证件号码',
                    icon: 'none',
                    mask: true
                });
                return;
            }

            if (regionErrorTip) {
                uni.showToast({
                    title: `请选择正确的联系地址信息`,
                    icon: 'none',
                    mask: true
                });
                return;
            }

            if (data.address.length < 4 || data.address.length > 50) {
                uni.showToast({
                    title: '详细地址必须在4-50个汉字之间',
                    icon: 'none',
                    mask: true
                });
                return;
            }

            if (data.companyPhone && !isMobileOrTel(data.companyPhone)) {
                uni.showToast({
                    title: '公司电话格式有误',
                    icon: 'none',
                    mask: true
                });
                return;
            }

            if (data.companyAddress && (data.companyAddress.length < 4 || data.companyAddress.length > 50)) {
                uni.showToast({
                    title: '公司详细地址必须在4-50个汉字之间',
                    icon: 'none',
                    mask: true
                });
                return;
            }

            if (this.isEdit) {
                this.editSupplierAgentRelationship();
            } else {
                this.addSupplierAgentRelationship();
            }
        },

        // 编辑代理代理关系
        editSupplierAgentRelationship: function () {
            let pageData = this;
            miniUpdateAgentInfo({
                supplierAgentRelationshipDto: JSON.stringify({
                    id: pageData.relationId,
                    agentName: pageData.name,
                    mobile: pageData.phone,
                    idType: this.papers[pageData.papersIndex].type,
                    idNumber: pageData.paperNumber,
                    contactProvince: pageData.province,
                    contactCity: pageData.city,
                    contactCounty: pageData.district,
                    address: pageData.address,
                    companyName: pageData.companyName,
                    companyMobile: pageData.companyPhone,
                    companyProvince: pageData.companyProvince,
                    companyCity: pageData.companyCity,
                    companyCounty: pageData.companyDistrict,
                    companyAddress: pageData.companyAddress,
                    remark: pageData.companyRemarks,
                    wxAvatar: pageData.$store.getters.userInfo.avatarUrl,
                    wxNickname: pageData.$store.getters.userInfo.nickName
                })
            }).then((res) => {
                if (res.status) {
                    this.setData({
                        isSuccess: true
                    });
                } else {
                    uni.showToast({
                        title: res.message,
                        icon: 'none',
                        mask: true
                    });
                }
            });
        },

        // 建立代理关系
        addSupplierAgentRelationship: function () {
            let pageData = this;
            addSupplierAgentRelationship({
                supplierAgentRelationshipDto: JSON.stringify({
                    code: pageData.qrCode,
                    agentName: pageData.name,
                    mobile: pageData.phone,
                    idType: pageData.papersIndex + 1,
                    idNumber: pageData.paperNumber,
                    contactProvince: pageData.province,
                    contactCity: pageData.city,
                    contactCounty: pageData.district,
                    address: pageData.address,
                    companyName: pageData.companyName,
                    companyMobile: pageData.companyPhone,
                    companyProvince: pageData.companyProvince,
                    companyCity: pageData.companyCity,
                    companyCounty: pageData.companyDistrict,
                    companyAddress: pageData.companyAddress,
                    remark: pageData.companyRemarks,
                    wxAvatar: pageData.$store.getters.userInfo.avatarUrl,
                    wxNickname: pageData.$store.getters.userInfo.nickName
                })
            }).then((res) => {
                if (res.status) {
                    this.setData({
                        isSuccess: true
                    });
                } else {
                    if (res.statusCode === 1111) {
                        uni.showModal({
                            title: '提交失败',
                            content: `代理申请人和供货商不可为同一人，请他人代理二维码申请`,
                            showCancel: false,
                            cancelColor: '#333333',
                            confirmColor: '#0659EE',
                            success: (res) => {
                                // this.onLoad(options)
                            }
                        });
                    } else {
                        uni.showToast({
                            title: res.message,
                            icon: 'none',
                            mask: true
                        });
                    }
                }
            });
        },

        // 输入框值的修改
        handleInputValue(e) {
            let type = e.currentTarget.dataset.type;
            this[type] = e.detail.value;
        },

        /**
         * 选择证件类型
         */
        selectPaper: function (e) {
            this.setData({
                papersIndex: e.detail.value
            });
        },

        /**
         * 选择省市区
         */
        selectRegion: function (e) {
            this.$refs.regionRef.showRegion();
        },

        /**
         * 选择省市区
         */
        selectCompanyRegion: function (e) {
            this.$refs.companyRegionRef.showRegion();
        },

        /**
         * 定位
         */
        location: function (e) {
            uni.chooseLocation({
                success: (res) => {
                    parseAddress({
                        address: res.address
                    })
                        .then((res) => {
                            const address = res.result[0].address;
                            this.setData({
                                region: address.province && address.city && address.county ? `${address.province}-${address.city}-${address.county}` : '请选择省-市-区',
                                province: address.province,
                                city: address.city,
                                district: address.county,
                                address: address.detail
                            });
                        })
                        .catch((err) => {
                            uni.showToast({
                                title: '定位失败，请重试',
                                icon: 'none',
                                mask: true
                            });
                            console.warn('智能解析失败', err);
                        });
                }
            });
        },

        /**
         * 公司定位
         */
        companyLocation: function (e) {
            uni.chooseLocation({
                success: (res) => {
                    parseAddress({
                        address: res.address
                    })
                        .then((res) => {
                            const address = res.result[0].address;
                            this.setData({
                                companyRegion: address.province && address.city && address.county ? `${address.province}-${address.city}-${address.county}` : '请选择省-市-区',
                                companyProvince: address.province,
                                companyCity: address.city,
                                companyDistrict: address.county,
                                companyAddress: address.detail
                            });
                        })
                        .catch((err) => {
                            uni.showToast({
                                title: '定位失败，请重试',
                                icon: 'none',
                                mask: true
                            });
                            console.warn('智能解析失败', err);
                        });
                }
            });
        },

        /**
         * 确定省市区选择
         */
        confirmRegion: function (e) {
            const region = this.$refs.regionRef.$data;
            const province = region.provinceList[region.regionIndex[0]]['text'];
            const city = region.cityList[region.regionIndex[1]]['text'];
            const district = region.districtList[region.regionIndex[2]] ? region.districtList[region.regionIndex[2]]['text'] : '';
            this.setData(
                {
                    region: `${province}-${city}-${district}`,
                    province: province,
                    city: city,
                    district: district
                },
                () => {
                    this.$refs.regionRef.hideRegion();
                }
            );
        },

        /**
         * 确定公司省市区选择
         */
        confirmCompanyRegion: function (e) {
            const region = this.$refs.companyRegionRef.$data;
            const province = region.provinceList[region.regionIndex[0]]['text'];
            const city = region.cityList[region.regionIndex[1]]['text'];
            const district = region.districtList[region.regionIndex[2]] ? region.districtList[region.regionIndex[2]]['text'] : '';
            this.setData(
                {
                    companyRegion: `${province}-${city}-${district}`,
                    companyProvince: province,
                    companyCity: city,
                    companyDistrict: district
                },
                () => {
                    this.$refs.companyRegionRef.hideRegion();
                }
            );
        }
    }
};
</script>
<style>
/* pagesPackage/agentModel/applyAgent/applyAgent.wxss */

/* 换行 */
.wordWrap {
    word-wrap: break-word;
    word-break: break-all;
    overflow: hidden;
}

.pagePrompt {
    padding: 20rpx 30rpx;
    font-size: 24rpx;
    color: #666;
}

.redColor {
    color: #ff0000;
}

.mustFillBox {
    background: #fff;
    font-size: 30rpx;
    margin-bottom: 20rpx;
}

.formItem {
    padding: 16rpx 30rpx;
    display: flex;
    align-items: center;
    justify-content: space-between;
    box-sizing: border-box;
    border-bottom: 2rpx solid #d9d9d9;
}

.lable .redColor {
    margin-right: 10rpx;
}

.formCon {
    width: 400rpx;
    text-align: right;
}

.selectiveFilling {
    background: #fff;
    font-size: 30rpx;
    margin-bottom: 100rpx;
}

.submitBtnBox {
    position: absolute;
    bottom: 0;
    width: 100%;
    padding: 20rpx;
    box-sizing: border-box;
    background: #fff;
}

.submitBtn {
    background: #0659EE;
    color: #fff;
    font-size: 32rpx;
    height: 88rpx;
    line-height: 88rpx;
}

/* 申请成功 */
.applySuccess {
    background: #fff;
    padding: 60rpx 30rpx 50rpx;
    text-align: center;
    margin-bottom: 50rpx;
}

.applySuccess image {
    width: 200rpx;
    height: 200rpx;
    margin-bottom: 20rpx;
}

.successText {
    color: #333;
    font-weight: 600;
    font-size: 36rpx;
    margin-bottom: 20rpx;
}

.successPrompt {
    font-size: 28rpx;
    color: #666;
    width: 600rpx;
    margin: auto;
}

.blurColor {
    color: #0659EE;
}

.successBtn {
    width: 335rpx;
    height: 80rpx;
    text-align: center;
    font-size: 32rpx;
    color: #0659EE;
    border: 2rpx solid #0659EE;
    border-radius: 10rpx;
    margin: 0 auto;
    line-height: 80rpx;
}

.arrow {
    width: 14rpx;
    height: 24rpx;
}

.cell {
    display: flex;
    align-items: center;
}

.field {
    display: flex;
    align-items: center;
    flex: 1;
}

.label {
    width: 130rpx;
    color: #666;
    font-size: 30rpx;
    margin-right: 60rpx;
    text-align-last: justify;
}

.location {
    width: 28rpx;
    height: 36rpx;
    padding: 10rpx 0 10rpx 30rpx;
}
</style>
