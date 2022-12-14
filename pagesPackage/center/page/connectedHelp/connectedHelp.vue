<template>
    <block>
        <!-- pagesPackage/center/page/connectedHelp/connectedHelp.wxml -->
        <view class="connectedHelp">
            <!-- nav -->
            <view class="helpNav">
                <view :class="'nav ' + (selectedNav === 1 ? 'selectedNav' : '')" @tap="handleSelectedNav" :data-index="1">连接说明</view>
                <view :class="'nav ' + (selectedNav === 2 ? 'selectedNav' : '')" @tap="handleSelectedNav" :data-index="2">打印机型号</view>
            </view>
            <!-- nav -->

            <!-- 连接说明 -->
            <view class="instructions" v-if="selectedNav === 1">
                <text>温馨提示:</text>
                <text>{{ title }}</text>
                <view class="configInstructions" @tap="configInstructions">
                    <image class="feedback" src="/static/pages/images/feedback.png"></image>
                    <text>配置说明</text>
                </view>
            </view>

            <!-- 支持的打印机列表列表 -->
            <view class="supportList" v-if="selectedNav === 2">
                <view class="printerSelectedView">
                    <view class="left_item">打印机品牌</view>
                    <view class="right_item" id="brandSelectedBtn" @tap="brandSelected">
                        {{ currentBrand }}
                        <image class="icon" id="brandSelectedBtn" src="/static/pages/images/custom/arrow_left.png"></image>
                    </view>
                </view>

                <view class="container-view" v-for="(item, index) in list" :key="index">
                    <view class="printer-item">
                        <image class="printer-icon" :src="item.img"></image>
                        <view class="printer-des">
                            <view>品牌：{{ item.brand }}</view>
                            <view>型号：{{ item.model }}</view>
                            <view>类型：{{ item.type }}</view>
                            <view>面单：{{ item.sheet }}</view>
                            <view>支持系统：{{ item.system }}</view>
                        </view>
                    </view>
                </view>
            </view>
        </view>

        <view class="mask-view" @tap="preventTouch" @touchmove.stop.prevent="preventTouchMove" v-if="showMask">
            <popover id="popover" ref="popoverRef">
                <popover-item ref="popoverItemRef"
                    :data-item="item"
                    @tap.native="menuItemSelected"
                    :hasline="brandList.length - 1 == index ? false : true"
                    v-for="(item, index) in brandList"
                    :key="index"
                >
                    <view class="popover-item">{{ item }}</view>
                </popover-item>
            </popover>
        </view>
    </block>
</template>

<script>
import popoverItem from '../../../../pages/components/popover-menu/popover-item';
import popover from '../../../../pages/components/popover-menu/popover';
// pagesPackage/center/page/connectedHelp/connectedHelp.js
import { getPrinterConfig, getByBrand, getAllBrands } from '../../../../utils/service.js';
export default {
    components: {
        popoverItem,
        popover
    },
    data() {
        return {
            selectedNav: 1,
            // 导航菜单，1：连接说明，2：打印机型号
            list: [],
            //支持的打印机列表
            brandList: [],
            //支持的打印机品牌列表
            title: '',
            details: [],
            showMask: false,
            currentBrand: '全部'
        };
    },
    /**
     * 生命周期函数--监听页面加载
     */
    onLoad: function (options) {
        getPrinterConfig({}).then((res) => {
            if (res.status) {
                this.setData({
                    title: res.result.title,
                    details: res.result.details
                });
            }
        });
        getAllBrands({}).then((res) => {
            let list = ['全部'];
            list.push(...res);
            this.setData({
                brandList: list
            });
        });
        this.getByBrand();
    },
    /**
     * 生命周期函数--监听页面初次渲染完成
     */
    onReady: function () {
        // this.popover = this.$mp.page.selectComponent('#popover');
    },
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
    onPullDownRefresh: function () {},
    /**
     * 页面上拉触底事件的处理函数
     */
    onReachBottom: function () {},
    /**
     * 用户点击右上角分享
     */
    onShareAppMessage: function () {},
    methods: {
        // 导航菜单选择 1：连接说明，2：打印机型号
        handleSelectedNav(e) {
            const index = e.currentTarget.dataset.index;
            this.setData({
                selectedNav: index
            });
        },

        //配置说明
        configInstructions: function () {
            uni.navigateTo({
                url: '../addPrinter/configInstructions/configInstructions?details=' + encodeURIComponent(JSON.stringify(this.details))
            });
        },

        preventTouch: function (e) {
            this.$refs.popoverRef.onHidePopover();
            this.setData({
                showMask: false
            });
        },

        // 拦截蒙版下列表滑动事件
        preventTouchMove: function (e) {},

        //品牌气泡窗
        brandSelected: function (e) {
            this.setData({
                showMask: true
            }); // 获取元素的坐标信息

            const query = uni.createSelectorQuery().in(this);
            query
                .selectAll('#' + e.target.id)
                .boundingClientRect((res) => {
                    this.$refs.popoverRef.onDisplay(res[0]);
                })
                .exec();
        },

        //筛选品牌
        menuItemSelected: function (e) {
            this.$refs.popoverRef.onHidePopover();
            this.setData({
                showMask: false,
                currentBrand: e.currentTarget.dataset.item
            });
            this.getByBrand();
        },

        getByBrand: function () {
            let brand = this.currentBrand === '全部' ? '' : this.currentBrand;
            getByBrand({
                brand: brand
            }).then((res) => {
                this.setData({
                    list: res
                });
            });
        }
    }
};
</script>
<style>
/* pagesPackage/center/page/connectedHelp/connectedHelp.wxss */

.connectedHelp {
    padding-top: 88rpx;
}

.helpNav {
    display: flex;
    align-items: center;
    justify-content: space-between;
    background: #fff;
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    z-index: 10;
}

.nav {
    width: 50%;
    padding: 20rpx 0;
    font-size: 30rpx;
    color: #999;
    border-bottom: 4rpx solid #fff;
    text-align: center;
}

.selectedNav {
    color: #0699EE;
    border-bottom: 4rpx solid #0699EE;
}

.instructions {
    padding: 0 20rpx;
}

.instructions > text {
    display: block;
    line-height: 2;
    color: #333;
}

.configInstructions {
    font-size: 28rpx;
    display: flex;
    align-items: center;
}

.configInstructions > image {
    width: 26rpx;
    height: 26rpx;
}

.configInstructions > text {
    color: #ff9515;
    margin-left: 10rpx;
}

.printerSelectedView {
    padding: 0 30rpx;
    background: white;
    display: flex;
    justify-content: center;
    align-items: center;
    width: 100%;
    height: 88rpx;
    box-sizing: border-box;
    border-top: 1px solid #e6e6e6;
    border-bottom: 1px solid #e6e6e6;
    position: fixed;
    top: 86rpx;
    left: 0;
    right: 0;
    z-index: 10;
}

.left_item {
    flex: 1;
    font-size: 30rpx;
    color: #333;
}

.right_item {
    flex: 0 1 auto;
    text-align: right;
    font-size: 30rpx;
    color: #333;
}

.icon {
    vertical-align: middle;
    width: 40rpx;
    height: 40rpx;
    margin-top: -6rpx;
}

.supportList {
    padding-top: 100rpx;
}

.printer-item {
    padding: 40rpx 30rpx;
    background: white;
    display: flex;
    justify-content: center;
    align-items: center;
    border-bottom: 1rpx solid #e6e6e6;
}

.printer-icon {
    flex: 0 1 auto;
    width: 180rpx;
    height: 180rpx;
}

.printer-des {
    flex: 1;
    display: block;
    margin-left: 30rpx;
}

.printer-des view {
    color: #333333;
    font-size: 26rpx;
    line-height: 40rpx;
}

.popover-item {
    text-align: center;
}

.mask-view {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    z-index: 100;
    background-color: rgba(0, 0, 0, 0.5);
}
</style>
