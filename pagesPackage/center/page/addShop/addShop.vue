<template>
    <view class="container">
        <view class="info">
            <view>中通快递管家小程序当前支持导入以下电商平台订单。</view>
            <view>
                <text>注：</text>
                <text class="yellowColor">淘宝、天猫、拼多多、京东</text>
                <text>电商平台订单获取与打印，请访问中通快递管家网页版(</text>
                <text class="blueColor" @tap="copyLink">https://yundadan.zto.com</text>
                <text>)</text>
            </view>
        </view>
        <view class="center2-content" :data-shopName="item.name" :data-paltformId="item.paltformId" @tap="shopInstruction" v-for="(item, index) in shopList" :key="index">
            <view class="shopInfo">
                <image class="shopLogo" :src="item.src"></image>
                <view class="shopName">{{ item.name }}</view>
            </view>

            <view>
                <view class="status">如何对接</view>
                <view class="arrow">></view>
            </view>
        </view>
    </view>
</template>

<script>
// pagesPackage/center/page/addShop/addShop.js
export default {
    data() {
        return {
            shopList: [
                // {
                //   name: '拼多多',
                //   paltformId: "Pdd",
                //   src: '../../../images/pinduoduo-shop.png'
                // },
                // {
                //   name: '京东',
                //   paltformId: "Jd",
                //   src: '../../../images/jingdong-shop.png'
                // },
                {
                    name: '头条',
                    paltformId: 'LuBan',
                    src: '/static/pages/images/custom/luban.png'
                },
                {
                    name: '快手',
                    paltformId: 'KuaiShou',
                    src: '/static/pages/images/kuaishou.png'
                },
                {
                    name: '有赞',
                    paltformId: 'YouZan',
                    src: '/static/pages/images/youzan-shop.png'
                }, //  {
                //   name: '淘宝',
                //   paltformId: "TaoBao",
                //   src: '../../../images/taobao-shop.png'
                // }, {
                //   name: '天猫',
                //   paltformId: "Tmall",
                //   src: '../../../images/tianmao-shop.png'
                // },
                {
                    name: '微店',
                    paltformId: 'Vdian',
                    src: '/static/pages/images/weidian-shop.png'
                },
                {
                    name: '贝贝网',
                    paltformId: 'BeiBei',
                    src: '/static/pages/images/beibei-shop.png'
                },
                {
                    name: '有量',
                    paltformId: 'YouLiang',
                    src: '/static/pages/images/youliang-shop.png'
                },
                {
                    name: '国美在线',
                    paltformId: 'Gome',
                    src: '/static/pages/images/guomei-shop.png'
                }, // {
                //   name: '一号店',
                //   paltformId: "Yhd",
                //   src: '../../../images/yihaodian-shop.png'
                // },
                {
                    name: '蘑菇街',
                    paltformId: 'MoGuJie',
                    src: '/static/pages/images/mogujie-shop.png'
                }, // {
                //   name: '美丽说',
                //   paltformId: "MeiLiShuo",
                //   src: '../../../images/meilishuo-shop.png'
                // },
                {
                    name: '折800',
                    paltformId: 'Zhe800',
                    src: '/static/pages/images/zhe800-shop.png'
                },
                {
                    name: '卷皮',
                    paltformId: 'JuanPi',
                    src: '/static/pages/images/juanpi-shop.png'
                } //  {
                //   name: '当当网',
                //   paltformId: "DangDang",
                //   src: '../../../images/dangdang-shop.png'
                // }
            ]
        };
    }
    /**
     * 生命周期函数--监听页面加载
     */,
    onLoad: function (options) {},
    methods: {
        // 复制链接
        copyLink: function () {
            uni.setClipboardData({
                data: 'https://yundadan.zto.com'
            });
        },

        // 如何对接
        shopInstruction: function (e) {
            const url = '/pagesPackage/center/page/shopInstruction/shopInstruction?paltformId=' + e.currentTarget.dataset.paltformid + '&shopName=' + e.currentTarget.dataset.shopname;
            console.log('url: ', url);
            uni.navigateTo({
                url: url
            });
        }
    }
};
</script>
<style>
.container {
    padding-bottom: 100rpx;
}

.normal-container {
    padding-bottom: 138rpx;
}

.center2-content {
    padding: 18rpx 30rpx;
    margin-bottom: 20rpx;
    background-color: #fff;
    display: flex;
    justify-content: space-between;
    align-items: center;
}

.shopLogo {
    width: 88rpx;
    height: 88rpx;
    display: inline-block;
}

.shopInfo {
    display: flex;
    align-items: center;
}

.shopName {
    width: 300rpx;
    line-height: 46rpx;
    font-size: 28rpx;
    color: #666;
    display: inline-block;
    margin-left: 20rpx;
}

.status {
    font-size: 28rpx;
    color: #666666;
    display: inline-block;
}

.arrow {
    color: #999999;
    display: inline-block;
    margin-left: 20rpx;
}

.yellowColor {
    color: #ff9515;
}

.blueColor {
    color: #3b95fa;
}

.info {
    padding: 30rpx;
    color: #666;
    font-size: 26rpx;
    line-height: 40rpx;
    background-color: #f2f4f7;
}
</style>
