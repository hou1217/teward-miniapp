<template>
    <block>
        <view class="fixReceive">
            <view class="fixNav">
                <view :class="'navItem ' + (navSelected === item.type && 'navItemSelected')" :data-type="item.type" @tap="handleNav" v-for="(item, index) in navData" :key="index">
                    {{ item.name }}
                </view>
            </view>

            <!-- 修改信息 -->
            <view class="fixModelBox" v-if="navSelected === 1">
                <!-- 运单号输入、扫描 -->
                <orderBill :inputValue="billCode" @handleScanBillCode="handleScanBillCode" />

                <!-- 收件人信息编辑 -->
                <view class="receiveEditBox">
                    <!-- 收件人姓名电话 -->
                    <view class="receiveNamePhoneBox">
                        <view class="receiveName">
                            <view class="floatLabel" v-if="receiveInfo.name">收件人姓名</view>
                            <input
                                :value="receiveInfo.name"
                                placeholder="收件人姓名"
                                maxlength="16"
                                placeholder-class="input-place-holder"
                                @input="listenInputValue"
                                data-type="name"
                                type="text"
                                confirm-type="done"
                            />
                        </view>
                        <view class="receivePhone">
                            <view>
                                <view class="floatLabel" v-if="receiveInfo.phone">手机或者0开头的固话</view>
                                <input
                                    type="text"
                                    placeholder="手机或者0开头的固话"
                                    :value="receiveInfo.phone"
                                    placeholder-class="input-place-holder"
                                    maxlength="20"
                                    @input="listenInputValue"
                                    data-type="phone"
                                    confirm-type="done"
                                />
                            </view>
                            <image @tap="getWxAddress" src="/static/pages/images/look.png" class="wxAddress"></image>
                        </view>
                    </view>
                    <!-- 省市区 -->
                    <view class="regionBox">
                        <view class="address" @tap="getRegionData">
                            <view v-if="receiveInfo.province && receiveInfo.city && receiveInfo.district" class="floatLabel">省-市-区</view>
                            <view :class="receiveInfo.province && receiveInfo.city && receiveInfo.district ? '' : 'input-place-holder'">{{ regionText }}</view>
                        </view>
                        <image class="gps" @tap="locationAddress" src="/static/pages/images/position.png" />
                    </view>
                    <!-- 详细地址 -->
                    <view class="receiveAddressBox">
                        <view>
                            <text v-if="receiveInfo.address" class="floatLabel">详细地址</text>
                            <input
                                placeholder="详细地址"
                                :value="receiveInfo.address"
                                maxlength="50"
                                placeholder-class="input-place-holder"
                                @input="listenInputValue"
                                data-type="address"
                                type="text"
                                confirm-type="done"
                            />
                        </view>
                    </view>
                </view>

                <!-- 智能填写 -->
                <view class="intelligent-fill">
                    <view class="block">
                        <view class="photoUpdateBox" v-if="!intellAddress" @tap="photoUpload">
                            <image class="photoUpdate" src="/static/pages/images/photoUpdate.png"></image>
                            <view>图片解析</view>
                        </view>
                        <textarea
                            :style="'width: ' + (intellAddress ? 650 : 500) + 'rpx;'"
                            :value="intellAddress"
                            class="address"
                            placeholder="请粘贴文本，如：张三，15312345688，湖北省武汉市汉江区新区123号"
                            placeholder-class="address-place-holder"
                            cursor-spacing="130"
                            data-type="intellAddress"
                            @input="listenInputValue"
                            maxlength="-1"
                            :show-confirm-bar="true"
                        />
                    </view>
                    <block v-if="intellAddress">
                        <view class="jieXiBottom">
                            <image class="photoUpdate" src="/static/pages/images/photoUpdate.png" @tap="photoUpload"></image>
                            <view>
                                <text @tap="clearIntellAddress" class="clear">清空</text>
                                <view class="jieXiBtn" @tap="intellAnalysis">解析</view>
                            </view>
                        </view>
                    </block>
                </view>

                <!-- 智能填写说明 -->
                <view class="intelligent-fill-explain" @tap="openExplain">
                    <i-icon type="feedback" :size="34" color="#999999" style="display: flex" />
                    <text>地址识别说明和示例</text>
                </view>

                <!-- 底部固定确认栏 -->
                <view class="submit-bar">
                    <view v-if="canConfirm" class="submit-btn" @tap="confirmFixReceive">确认</view>
                    <view v-else class="disable submit-btn">确认</view>
                </view>
            </view>

            <!-- 修改记录 -->
            <view v-if="navSelected === 2">
                <!-- 时间筛选条件 -->
                <searchTime
                    id="searchTime"
                    normal="请输入运单号"
                    :searchJump="false"
                    :search="true"
                    :time="true"
                    :shopVisible="false"
                    :showRelated="false"
                    @timeRange="timeRangeEvent"
                    @searchValue="searchEvent"
                ></searchTime>

                <view v-if="receiveInfoList.length === 0" class="noReceiveList">
                    <image src="/static/images/noprice.png"></image>
                    <view>还没有修改记录</view>
                </view>

                <!-- 修改记录列表 -->
                <view class="receiveFixListBox" v-else>
                    <view class="receiveFixListItem" v-for="(item, index) in receiveInfoList" :key="index">
                        <view class="title">
                            <view class="billCode" :data-value="item.billCode" @tap.stop.prevent="copyValue(item.billCode)">
                                <text>{{ item.billCode }}</text>
                                <image class="copy" src="/static/images/express/copy.png"></image>
                            </view>
                            <view class="lookLogistics" @tap="lookLogistics(item)" :data-item="item">
                                <text>查看物流</text>
                                <image src="/static/pages/images/left-arrow.png"></image>
                            </view>
                        </view>

                        <view class="fixListConBox">
                            <view class="orderInfo">
                                <view>修改类型：改收件信息</view>
                                <view class="receiveInfo">
                                    收件信息：{{
                                        item.receiveUser +
                                        ',' +
                                        (item.receiveMobile || item.receivePhone) +
                                        ',' +
                                        item.receiveProvince +
                                        '-' +
                                        item.receiveCity +
                                        '-' +
                                        item.receiveCountry +
                                        ',' +
                                        item.receiveAddress
                                    }}
                                </view>
                                <view>发起时间：{{ item.gmtCreate }}</view>
                            </view>
                            <view :class="'orderState ' + stateTextColor[item.interceptorsStatus]">{{ interceptorsStatus[item.interceptorsStatus] }}</view>
                        </view>
                    </view>

                    <view v-if="receiveInfoList.length !== 0">
                        <view class="loadOver" v-if="loadOver">数据已加载完全</view>
                        <view class="loadOver" v-if="!loadOver">上拉加载更多...</view>
                    </view>
                </view>
            </view>
        </view>

        <!-- 省市区选择 -->
        <region id="region" ref="regionRef" :region-txt="regionText" @confirmDate="confirmRegion"></region>
        <!-- 省市区选择 -->

        <!-- 地址解析说明弹框 -->
        <van-popup :show="explainVisible" @close="closeExplain" @touchmove.native.stop.prevent="touchmove" custom-class="explain-popup-root">
            <view class="explain-popup">
                <text class="title">地址识别说明和示例</text>
                <image src="/static/pages/images/close1.png" class="close" @tap="closeExplain" />
                <view class="explain-info">
                    <text class="label">1</text>
                    <text class="text">复制地址信息到系统粘贴板中</text>
                </view>
                <image src="https://fscdn.zto.com/fs1/M01/F8/64/wKhBFV3TgvWAB66RAABInz_tfzA531.png" class="address-explain" />
                <view class="explain-info" style="margin-bottom: 55rpx">
                    <text class="label">2</text>
                    <text class="text">打开中通快递管家小程序，在寄快递和新建地址时，粘贴到输入框会自动识别地址，无需再手动输入。</text>
                </view>
                <view class="explain-info">
                    <text class="label">3</text>
                    <text class="text">输入多个地址需要使用分号“；”隔开。</text>
                </view>
            </view>
        </van-popup>
    </block>
</template>

<script>
import searchTime from '../../pages/components/searchTime/searchTime';
import vanPopup from '../../components/popup/index';
import region from '../../components/region/region';
import orderBill from '../../pages/components/billCode/index';
import iIcon from '../../components/icon/index';
// pages/fixReceive/index.js
import regeneratorRuntime from '../../libs/regenerator';
import { parseAddress, addInterceptors, checkBillCode, queryUpdateAddressRecord } from '../../utils/service';
import { isBlank, isMobileOrTel, isMobile, formatDate } from '../../utils/util';
const utils = require('../../utils/util');
const app = getApp();
export default {
    components: {
        searchTime,
        vanPopup,
        region,
        orderBill,
        iIcon
    },
    data() {
        return {
            navData: [
                {
                    type: 1,
                    name: '修改信息'
                },
                {
                    type: 2,
                    name: '修改记录'
                }
            ],
            isBillCode: false,
            // 运单号是否符合规则
            navSelected: 1,
            // 导航栏默认选中
            billCode: '',
            // 运单号
            receiveInfo: {
                province: '',
                city: '',
                district: '',
                address: '',
                name: '',
                phone: ''
            },
            // 收件人信息
            canConfirm: false,
            // 是否允许提交
            regionText: '请选择省-市-区',
            // 省市区选择器的值
            intellAddress: '',
            // 用户输入的智能填写
            explainVisible: false,
            // 地址解析说明弹窗状态
            startTime: '',
            // 开始时间
            endTime: '',
            // 结束时间
            searchBillCode: null,
            // 修改记录查询的运单号
            page: 1,
            //当前修改记录页数
            total: 0,
            // 数据总条数
            loadOver: false,
            // 数据是否全部加载
            receiveInfoList: [],
            // 修改记录列表
            interceptorsStatus: {
                1: '处理中',
                2: '修改成功',
                3: '修改失败',
                4: '取消修改'
            },
            // 修改记录状态
            stateTextColor: {
                1: 'blueColor',
                2: 'blackColor',
                3: 'yellowColor',
                4: 'greyColor'
            } // 修改记录状态的文字颜色
        };
    },
    /**
     * 生命周期函数--监听页面加载
     */
    onLoad: function (options) {
        // 获取 region 组件
        // this.regionRef = this.$refs.regionRef;
    },
    /**
     * 生命周期函数--监听页面初次渲染完成
     */
    onReady: function () {},
    /**
     * 生命周期函数--监听页面显示
     */
    onShow: function () {},
    /**
     * 生命周期函数--监听页面隐藏
     */
    onHide: function () {},
    /**
     * 生命周期函数--监听页面卸载
     */
    onUnload: function () {},
    /**
     * 页面相关事件处理函数--监听用户下拉动作
     */
    onPullDownRefresh: function () {
        uni.stopPullDownRefresh();

        if (this.navSelected === 1) {
            return;
        }

        this.setData(
            {
                page: 1,
                //当前修改记录页数
                total: 0,
                // 数据总条数
                loadOver: false,
                // 数据是否全部加载
                receiveInfoList: [] // 修改记录列表
            },
            () => {
                this.queryUpdateAddressRecord({
                    startTime: this.startTime || formatDate(new Date(), '-', 'date'),
                    // 开始时间
                    endTime: this.endTime || formatDate(new Date(), '-', 'date') // 结束时间
                });
            }
        );
    },
    /**
     * 页面上拉触底事件的处理函数
     */
    onReachBottom: function () {
        if (this.navSelected === 1) {
            return;
        }

        let params = {
            startTime: this.startTime,
            // 开始时间
            endTime: this.endTime // 结束时间
        };
        let page = this.page;
        let total = this.total;
        if (this.searchBillCode) {
            params = {
                billCode: this.searchBillCode
            };
        }

        page += 1;

        if (page > Math.ceil(total / 10)) {
            page -= 1;
            this.setData({
                loadOver: true
            });
        } else {
            this.setData(
                {
                    page: page
                },
                () => {
                    this.queryUpdateAddressRecord(params);
                }
            );
        }
    },
    /**
     * 用户点击右上角分享
     */
    onShareAppMessage: function () {},
    methods: {
        // 修改记录查询
        queryUpdateAddressRecord(params) {
            uni.showLoading({
                title: '加载中...',
                mask: true
            });
            queryUpdateAddressRecord({
                interceptorsRecordDto: JSON.stringify({ ...params, page: this.page, pageSize: 10 })
            }).then((res) => {
                if (res.status) {
                    const arr = res.result.list ? [...this.receiveInfoList, ...res.result.list] : this.receiveInfoList;
                    this.setData({
                        receiveInfoList: arr,
                        total: res.result.total,
                        loadOver: arr.length === res.result.total
                    });
                } else {
                    uni.showToast({
                        title: res.message,
                        icon: 'none',
                        mask: true
                    });
                }

                uni.hideLoading();
            });
        },

        // 查看物流
        lookLogistics(item) {
            // const item = e.currentTarget.dataset.item;

            if (item.billCode) {
                uni.navigateTo({
                    url: '/pagesPackage/orderWay/index?billCode=' + item.billCode + '&expressNo=' + item.expressNo + '&phone=' + (item.sendMobile || item.recMobile)
                });
            }
        },

        // 确认提交收件人信息
        confirmFixReceive() {
            app.mtj.trackEvent('change_submit');

            if (!this.validateAddressConfirm()) {
                return;
            }

            uni.showLoading({
                title: '正在提交...',
                mask: true
            }); // interceptorsType 退回类型：1.返回收件网点，2.返回寄件人地址，3修改收件人地址

            const data = this;
            addInterceptors({
                billCode: data.billCode,
                interceptorsType: 3,
                receiveUser: data.receiveInfo.name,
                receiveMobile: isMobile(data.receiveInfo.phone) ? data.receiveInfo.phone : '',
                receivePhone: !isMobile(data.receiveInfo.phone) ? data.receiveInfo.phone : '',
                receiveProvince: data.receiveInfo.province,
                receiveCity: data.receiveInfo.city,
                receiveCountry: data.receiveInfo.district,
                receiveAddress: data.receiveInfo.address
            }).then((res) => {
                uni.hideLoading();

                if (res.status) {
                    uni.showToast({
                        title: '收件人信息修改成功',
                        icon: 'none',
                        mask: true
                    });
                    this.initData();
                } else {
                    uni.showToast({
                        title: res.message,
                        icon: 'none',
                        mask: true
                    });
                }
            });
        },

        // 数据初始化
        initData() {
            this.setData({
                isBillCode: false,
                // 运单号是否符合规则
                navSelected: 1,
                // 导航栏默认选中
                billCode: '',
                // 运单号
                receiveInfo: {},
                // 收件人信息
                canConfirm: false,
                // 是否允许提交
                regionText: '请选择省-市-区',
                // 省市区选择器的值
                intellAddress: '',
                // 用户输入的智能填写
                explainVisible: false,
                // 地址解析说明弹窗状态
                startTime: '',
                // 开始时间
                endTime: '',
                // 结束时间
                searchBillCode: null,
                // 修改记录查询的运单号
                page: 1,
                //当前修改记录页数
                total: 0,
                // 数据总条数
                loadOver: false,
                // 数据是否全部加载
                receiveInfoList: [] // 修改记录列表
            });
        },

        // 时间范围查询
        timeRangeEvent: function (e) {
            this.setData(
                {
                    startTime: e.detail.beforeDate,
                    // 开始时间
                    endTime: e.detail.afterDate,
                    // 结束时间
                    page: 1,
                    //当前修改记录页数
                    total: 0,
                    // 数据总条数
                    loadOver: false,
                    // 数据是否全部加载
                    receiveInfoList: [] // 修改记录列表
                },
                () => {
                    this.queryUpdateAddressRecord({
                        startTime: e.detail.beforeDate,
                        // 开始时间
                        endTime: e.detail.afterDate // 结束时间
                    });
                }
            );
        },

        // 搜索框查询
        searchEvent: function (e) {
            if (e.detail != undefined) {
                this.setData(
                    {
                        searchBillCode: e.detail,
                        page: 1,
                        //当前修改记录页数
                        total: 0,
                        // 数据总条数
                        loadOver: false,
                        // 数据是否全部加载
                        receiveInfoList: [] // 修改记录列表
                    },
                    () => {
                        this.queryUpdateAddressRecord({
                            billCode: e.detail,
                            startTime: this.startTime || formatDate(new Date(), '-', 'date'),
                            // 开始时间
                            endTime: this.endTime || formatDate(new Date(), '-', 'date') // 结束时间
                        });
                    }
                );
            }
        },

        /**
         * 打开地址解析说明
         */
        openExplain: function () {
            this.setData({
                explainVisible: true
            });
        },

        /**
         * 关闭地址解析说明
         */
        closeExplain: function () {
            this.setData({
                explainVisible: false
            });
        },

        // 图片解析
        photoUpload: function () {
            uni.chooseImage({
                count: 1,
                // 默认9
                sizeType: ['compressed'],
                // 可以指定是原图还是压缩图，默认二者都有
                sourceType: ['album', 'camera'],

                // 可以指定来源是相册还是相机，默认二者都有
                success(res) {
                    const src = res.tempFilePaths[0];
                    uni.navigateTo({
                        url: '../components/photoUpdate/photoUpdate?src=' + src
                    });
                }
            });
        },

        /**
         * 清空智能填写
         */
        clearIntellAddress: function () {
            this.setData({
                intellAddress: ''
            });
        },

        /**
         * 智能解析
         */
        intellAnalysis: function () {
            const reg = /[\;\；]/g;
            let before = this.intellAddress.split(reg);

            for (let i = 0; i < before.length; i++) {
                if (isBlank(before[i])) {
                    before.splice(i--, 1);
                }
            }

            const param = {
                address: before.join(';')
            };
            parseAddress(param)
                .then((res) => {
                    if (res.status) {
                        const temp = res.result[0];
                        let address = this.receiveInfo;
                        address.name = temp.name || address.name;
                        address.phone = temp.phone || address.phone;
                        address.province = temp.address.province || address.province;
                        address.city = temp.address.city || address.city;
                        address.district = temp.address.county || address.district;
                        address.address = temp.address.detail.slice(0, 50) || address.address;
                        this.setData(
                            {
                                receiveInfo: address,
                                regionText: address.province && address.city && address.district ? `${address.province}-${address.city}-${address.district}` : '请选择省-市-区'
                            },
                            () => {
                                this.validateCanConfirm();
                            }
                        );
                    } else {
                        uni.showToast({
                            title: '智能解析失败，请重试',
                            icon: 'none',
                            mask: true
                        });
                    }
                })
                .catch((e) => {
                    console.warn(`智能解析失败：${e}`);
                });
        },

        /**
         * 监听姓名、电话、详细地址输入
         */
        listenInputValue: function (e) {
            let type = e.currentTarget.dataset.type;
            let value = e.detail.value;
            if (type === 'phone') {
                value = e.detail.value.replace(/[^0-9-\*]/g, '');
            }

            if (type === 'intellAddress') {
                this.setData({
                    intellAddress: e.detail.value
                });
                return;
            }

            this.setData(
                {
                    receiveInfo: { ...this.receiveInfo, [type]: value }
                },
                () => {
                    this.validateCanConfirm();
                }
            );
        },

        // 获取微信地址授权
        getWxAddress: function () {
            var that = this; //小程序自带收货地址

            uni.chooseAddress({
                success: function (data) {
                    if (data.provinceName === '上海市' || data.provinceName === '北京市' || data.provinceName === '天津市' || data.provinceName === '重庆市') {
                        data.provinceName = data.provinceName.substring(0, 2);
                    }

                    console.log(data); //定义地址信息

                    const receiveInfo = {
                        name: data.userName,
                        phone: data.telNumber,
                        province: data.provinceName,
                        city: data.cityName,
                        district: data.countyName,
                        address: data.detailInfo
                    }; //setData一下地址

                    that.setData(
                        {
                            receiveInfo: receiveInfo,
                            regionText: data.provinceName + '-' + data.cityName + '-' + data.countyName
                        },
                        () => {
                            that.validateCanConfirm();
                        }
                    );
                }
            });
        },

        /**
         * 选择省市区
         */
        getRegionData: function () {
            this.$refs.regionRef.showRegion();
        },

        /**
         * 确定省市区选择
         */
        confirmRegion: function () {
            const region = this.$refs.regionRef.$data;
            const province = region.provinceList[region.regionIndex[0]]['text'];
            const city = region.cityList[region.regionIndex[1]]['text'];
            const district = region.districtList[region.regionIndex[2]] ? region.districtList[region.regionIndex[2]]['text'] : '';
            this.setData(
                {
                    regionText: `${province}-${city}-${district}`,
                    ['receiveInfo.province']: province,
                    ['receiveInfo.city']: city,
                    ['receiveInfo.district']: district
                },
                () => {
                    this.$refs.regionRef.hideRegion();
                    this.validateCanConfirm();
                }
            );
        },

        /**
         * 定位
         */
        locationAddress: function () {
            uni.chooseLocation({
                success: (res) => {
                    console.log(res);
                    parseAddress({
                        address: res.address
                    })
                        .then((res) => {
                            const address = res.result[0].address;
                            this.setData(
                                {
                                    regionText: address.province && address.city && address.county ? `${address.province}-${address.city}-${address.county}` : '请选择省-市-区',
                                    ['receiveInfo.province']: address.province,
                                    ['receiveInfo.city']: address.city,
                                    ['receiveInfo.district']: address.county,
                                    ['receiveInfo.address']: address.detail
                                },
                                () => {
                                    this.validateCanConfirm();
                                }
                            );
                        })
                        .catch((err) => {
                            uni.showToast({
                                title: '定位失败，请重试',
                                icon: 'none',
                                mask: true
                            });
                        });
                }
            });
        },

        // 更改运单号
        handleScanBillCode(billCode) {
            app.mtj.trackEvent('change_bill_scan');

            if (billCode.detail) {
                checkBillCode({
                    billCode: billCode.detail
                }).then((res) => {
                    if (res.status) {
                        this.setData({
                            billCode: billCode.detail,
                            isBillCode: true
                        });
                    } else {
                        this.setData({
                            billCode: billCode.detail,
                            isBillCode: false
                        });
                        uni.showToast({
                            title: res.message,
                            icon: 'none',
                            mask: true,
                            duration: 3000
                        });
                    }
                });
            }
        },

        // 导航栏改变
        handleNav(e) {
            // this.initData()
            if (e.currentTarget.dataset.type === 2) {
                this.setData({
                    searchBillCode: null,
                    // 修改记录查询的运单号
                    page: 1,
                    //当前修改记录页数
                    total: 0,
                    // 数据总条数
                    loadOver: false,
                    // 数据是否全部加载
                    receiveInfoList: [] // 修改记录列表
                });
                this.queryUpdateAddressRecord({
                    startTime: formatDate(new Date(), '-', 'date'),
                    endTime: formatDate(new Date(), '-', 'date')
                });
            }

            this.setData({
                navSelected: e.currentTarget.dataset.type
            });
        },

        /**
         * 提交时校验地址信息
         */
        validateAddressConfirm: function () {
            const receiveInfo = this.receiveInfo;

            if (isBlank(receiveInfo.name)) {
                uni.showToast({
                    title: '姓名不能为空',
                    icon: 'none',
                    mask: true
                });
                return false;
            }

            if (isBlank(receiveInfo.phone)) {
                uni.showToast({
                    title: '联系电话不能为空',
                    icon: 'none',
                    mask: true
                });
                return false;
            }

            if (isBlank(receiveInfo.province) || isBlank(receiveInfo.city) || isBlank(receiveInfo.district)) {
                uni.showToast({
                    title: '省市区信息不完整',
                    icon: 'none',
                    mask: true
                });
                return false;
            }

            if (isBlank(receiveInfo.address)) {
                uni.showToast({
                    title: '详细地址不能为空',
                    icon: 'none',
                    mask: true
                });
                return false;
            }

            if (!isMobileOrTel(receiveInfo.phone)) {
                uni.showToast({
                    title: '联系电话格式有误',
                    icon: 'none',
                    mask: true
                });
                return false;
            }

            if (receiveInfo.address.length < 4 || receiveInfo.address.length > 50) {
                uni.showToast({
                    title: '详细地址必须在4-50个汉字之间',
                    icon: 'none',
                    mask: true
                });
                return false;
            }

            if (!this.isBillCode) {
                uni.showToast({
                    title: '请输入正确的运单号',
                    icon: 'none',
                    mask: true
                });
                return false;
            }

            return true;
        },

        /**
         * 输入时动态校验
         */
        validateAddress: function (address) {
            if (isBlank(address.name)) {
                return false;
            }

            if (isBlank(address.phone)) {
                return false;
            }

            if (isBlank(address.province) || isBlank(address.city) || isBlank(address.district)) {
                return false;
            }

            if (isBlank(address.address)) {
                return false;
            }

            return true;
        },

        /**
         * 校验是否可以确认
         */
        validateCanConfirm: function () {
            if (this.validateAddress(this.receiveInfo)) {
                this.setData({
                    canConfirm: true
                });
            } else {
                this.setData({
                    canConfirm: false
                });
            }
        },

        copyValue(value) {
			utils.copyValue(value)
            console.log('占位：函数 copyValue 未声明');
        },

        touchmove() {
            console.log('占位：函数 touchmove 未声明');
        }
    }
};
</script>
<style>
/* pages/fixReceive/index.wxss */

.fixNav {
    display: flex;
    align-items: center;
    background: #fff;
    font-size: 28rpx;
    border-bottom: 2rpx solid #cccccc;
}

.navItem {
    width: 50%;
    text-align: center;
    line-height: 50rpx;
    padding: 16rpx 0;
    border-bottom: 4rpx solid #fff;
    color: #999;
}

.navItemSelected {
    color: #3b95fa;
    border-bottom: 4rpx solid #3b95fa;
}

.fixModelBox {
    margin-top: 16rpx;
}

.receiveEditBox {
    margin-top: 16rpx;
    background: #fff;
    margin-bottom: 50rpx;
}

.receiveNamePhoneBox,
.regionBox {
    display: flex;
    align-items: center;
    padding: 20rpx 30rpx;
    height: 80rpx;
    border-bottom: 2rpx solid #e6e6e6;
}

.receiveNamePhoneBox input {
    color: #333;
    font-size: 28rpx;
    line-height: 40rpx;
}

.receiveName,
.receivePhone {
    width: 50%;
    font-size: 28rpx;
    line-height: 40rpx;
}

.receivePhone {
    padding-left: 20rpx;
    display: flex;
    align-items: center;
}

.receiveName {
    border-right: 2rpx solid #e6e6e6;
}

.floatLabel {
    font-size: 22rpx;
    color: #ccc;
    line-height: 30rpx;
}

.input-place-holder {
    font-size: 28rpx;
    color: #ccc;
    line-height: 40rpx;
}

.wxAddress {
    width: 44rpx;
    height: 44rpx;
    margin-left: 10rpx;
}

.regionBox .address {
    width: 90%;
    line-height: 50rpx;
    font-size: 28rpx;
    color: #333;
}

.regionBox .address .input-place-holder {
    height: 50rpx;
}

.gps {
    padding: 20rpx;
    width: 28rpx;
    height: 36rpx;
}

.receiveAddressBox {
    display: flex;
    align-items: center;
    padding: 20rpx 30rpx;
    height: 80rpx;
    color: #333;
    font-size: 28rpx;
}

.receiveAddressBox view {
    width: 100%;
}

.intelligent-fill {
    background: #fff;
    width: 710rpx;
    margin: 60rpx 20rpx 0 20rpx;
    border-radius: 10rpx;
    box-shadow: 0 2rpx 10px rgba(0, 0, 0, 0.1);
    display: flex;
    flex-direction: column;
    min-height: 200rpx;
    max-height: 347rpx;
}

.intelligent-fill .title {
    font-size: 26rpx;
    line-height: 32rpx;
    color: #666;
    margin: 27rpx 0 24rpx 27rpx;
}

.intelligent-fill .horizontal-line {
    width: 650rpx;
    height: 1px;
    background: #d9d9d9;
}

.intelligent-fill .address-place-holder {
    color: #ccc;
    font-size: 28rpx;
    line-height: 40rpx;
    text-align: justify;
}

.intelligent-fill .block {
    display: flex;
    flex-direction: row;
}

.block .photoUpdateBox {
    margin: 40rpx 30rpx;
    text-align: center;
}

.photoUpdateBox {
    font-size: 28rpx;
}

.intelligent-fill .address {
    height: 130rpx;
    margin-left: 30rpx;
    margin-top: 50rpx;
    font-size: 28rpx;
    line-height: 40rpx;
    color: #666;
    text-align: justify;
}

.intelligent-fill-explain {
    font-size: 24rpx;
    color: #999999;
    margin-top: 30rpx;
    display: flex;
    justify-content: center;
    align-items: center;
}

.intelligent-fill-explain .feedback {
    width: 26rpx;
    height: 26rpx;
    margin-right: 10rpx;
}

.photoUpdate {
    width: 62rpx;
    height: 62rpx;
}

.jieXiBottom {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 20rpx 35rpx;
}

.jieXiBottom .clear {
    color: #333333;
    font-size: 26rpx;
    line-height: 32rpx;
}

.jieXiBtn {
    display: inline-block;
    background: #3b95fa;
    border-radius: 10rpx;
    color: #fff;
    font-size: 28rpx;
    line-height: 36rpx;
    padding: 10rpx 40rpx;
    margin-left: 40rpx;
}

.save-address {
    margin: 20rpx;
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-right: 40rpx;
}

.save-address .clear-data {
    color: #3b95fa;
}

.save-address text {
    font-size: 26rpx;
    color: #999;
}

.submit-bar {
    width: 750rpx;
    height: 100rpx;
    background: #fff;
    position: fixed;
    left: 0;
    bottom: 0;
    display: flex;
    justify-content: center;
    align-items: center;
    box-shadow: 1px 1px 7rpx #e6e6e6 inset;
}

.submit-bar .submit-btn {
    width: 690rpx;
    height: 80rpx;
    background: #3b95fa;
    border-radius: 10rpx;
    color: #fff;
    font-size: 32rpx;
    line-height: 36rpx;
    display: flex;
    justify-content: center;
    align-items: center;
}

.submit-bar .disable {
    background: #ccc;
}

.explain-popup-root {
    border-radius: 10rpx;
}

.explain-popup {
    width: 540rpx;
    height: 707.8rpx;
    display: flex;
    flex-direction: column;
}

.explain-popup .title {
    font-size: 32rpx;
    line-height: 32rpx;
    color: #333;
    margin-top: 39rpx;
    margin-bottom: 63rpx;
    margin-left: 127rpx;
    margin-right: 127rpx;
}

.explain-popup .close {
    width: 24rpx;
    height: 24rpx;
    position: absolute;
    right: 38rpx;
    top: 39rpx;
}

.explain-popup .explain-info {
    font-size: 28rpx;
    line-height: 32rpx;
    color: #333;
    display: flex;
    flex-direction: row;
}

.explain-popup .explain-info .label {
    width: 36rpx;
    height: 36rpx;
    border-radius: 50%;
    background: #3b95fa;
    margin-left: 40rpx;
    margin-right: 20rpx;
    color: #fff;
    font-size: 22rpx;
    display: flex;
    justify-content: center;
    align-items: center;
}

.explain-popup .explain-info .text {
    width: 389rpx;
    text-align: justify;
}

.explain-popup .address-explain {
    width: 448rpx;
    height: 168rpx;
    margin: 30rpx 40rpx;
}

.receiveFixListBox {
    margin-top: 16rpx;
}

.receiveFixListItem {
    margin-bottom: 16rpx;
    background: #fff;
}

.title {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 16rpx 30rpx;
    border-bottom: 2rpx solid #e6e6e6;
    font-size: 30rpx;
}

.fixListConBox {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    font-size: 30rpx;
    padding: 20rpx 30rpx;
}

.orderInfo {
    width: 78%;
    color: #666666;
}

.orderState {
    width: 20%;
    font-size: 32rpx;
    padding-top: 10rpx;
    text-align: right;
}

.loadOver {
    width: 100%;
    height: 70rpx;
    line-height: 70rpx;
    text-align: center;
    color: #999;
    font-size: 24rpx;
    background-color: #f2f4f7;
}

.noReceiveList {
    padding: 100rpx 0 0;
    text-align: center;
}

.noReceiveList image {
    width: 460rpx;
    height: 460rpx;
    margin-bottom: 20rpx;
}

.noReceiveList view {
    color: #999999;
    font-size: 28rpx;
}

.billCode {
    display: flex;
    align-items: center;
}

.copy {
    width: 30rpx;
    height: 30rpx;
    margin-left: 20rpx;
}

.lookLogistics {
    color: #666666;
    display: flex;
    align-items: center;
}

.lookLogistics image {
    width: 20rpx;
    height: 20rpx;
    margin-left: 10rpx;
}

.receiveInfo {
    margin: 10rpx 0;
    display: -webkit-box;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 3;
    overflow: hidden;
    word-break: break-all;
}

.blueColor {
    color: #3b95fa;
}

.blackColor {
    color: #333333;
}

.yellowColor {
    color: #ff7e00;
}

.greyColor {
    color: #666666;
}
</style>
