<template>
    <view class="container">
        <view class="title">选择默认尺寸</view>
		<view class="tips">根据选择的尺寸，打印不同快递公司模板。如果快递公司没有该尺寸的模板，则选择其他尺寸模板</view>
		<view class="tab-list">
			<view class="tab-column" :class="active===item.text ? 'active' : ''" v-for="item in templateArray" :key="item.text" @tap.stop="choiceTab(item)">
				<view class="tab-text">{{item.text}}</view>
			</view>
		</view>
		<view class="title">快递模版</view>
		<view class="templateBox">
			<view class="template-list">
				<view class="template-list-column">
					<view class="template-list-column-left" @tap.stop="previewImage">
						<image class="template-image" src="/pagesPackage/static/image/cainiao.png"></image>
						<view class="template-content">
							<view class="template-name">中通100*180两联（菜鸟）</view>
							<view class="template-num">尺寸（宽*高）：100*180</view>
							<view class="template-company">物流公司：中通快递</view>
						</view>
					</view>
					<view class="template-list-column-right" @tap.stop="goEdit">
						<image class="template-image" src="/pagesPackage/static/image/bianji.png"></image>
					</view>
				</view>
				<view class="template-list-column">
					<view class="template-list-column-left">
						<image class="template-image" src="/pagesPackage/static/image/cainiao.png"></image>
						<view class="template-content">
							<view class="template-name">中通100*180两联（菜鸟）</view>
							<view class="template-num">尺寸（宽*高）：100*180</view>
							<view class="template-company">物流公司：中通快递</view>
						</view>
					</view>
					<view class="template-list-column-right">
						<image class="template-image" src="/pagesPackage/static/image/bianji.png"></image>
					</view>
				</view>
			</view>
		</view>
    </view>
</template>

<script>
import { queryMiniTemplates, getCustomerUserInfo, wxGetUserInfo, setBuriedPoint, miniappLogin, login, wxLogin } from '../../utils/service';
const app = getApp();
export default {
    data() {
        return {
            templateArray: [{
				text: '76*130 一联单',
				list: []
			}, {
				text: '100*180 二联单',
				list: []
			}, {
				text: '76*180 三联单',
				list: []
			}, {
				text: '100*180三联单',
				list: []
			}],
            index: 0,
			active: '76*130 一联单'
        };
    }
    /**
     * 生命周期函数--监听页面加载
     */,
    onLoad: function (options) {
        // this.getTemplate();
        let params = {
            eventId: '45001'
        };
        setBuriedPoint(params);
    },
    /**
     * 生命周期函数--监听页面初次渲染完成
     */
    onReady: function () {},
    /**
     * 生命周期函数--监听页面显示
     */
    onShow: function () {},
    methods: {
		goEdit() {
			uni.navigateTo({
				url: `/pagesPackage/editTemplate/editTemplate?edit=`
			});
		},
		previewImage(image) {
			uni.previewImage({
				current: 'https://fscdn.zto.com/fs1/M03/F8/85/wKhBFl3TgvWAXG6FAAA8Ej02f7Q381.png',
				indicator: 'default',
				urls: ['https://fscdn.zto.com/fs1/M03/F8/85/wKhBFl3TgvWAXG6FAAA8Ej02f7Q381.png', 'https://fscdn.zto.com/fs1/M03/F8/85/wKhBFl3TgvWAXG6FAAA8Ej02f7Q381.png']
			})
		},
		choiceTab(item) {
			this.active = item.text
		},
        /**
         * 跳转到个人信息
         */
        toUserInfo: function () {},

        /**
         * picker选择器
         * @param e
         */
        bindPickerChange(e) {
            let printTemplate = this.templateArray[e.detail.value];

            if (printTemplate.templateName.indexOf('一联单') !== -1) {
                let params = {
                    eventId: '45002'
                };
                setBuriedPoint(params);
            }

            uni.setStorageSync('printTemplate', printTemplate);
            this.setData({
                index: e.detail.value
            });
        },

        // getTemplate() {
        //     queryMiniTemplates({})
        //         .then((res) => {
        //             if (res.status) {
        //                 this.setData({
        //                     templateArray: res.result
        //                 });
        //                 const printTemplate = uni.getStorageSync('printTemplate');

        //                 for (let i = 0; i < res.result.length; i++) {
        //                     if ((printTemplate && res.result[i].templateId === printTemplate.templateId) || (!printTemplate && res.result[i].systemDefault)) {
        //                         this.setData({
        //                             index: i
        //                         });
        //                     }
        //                 }
        //             } else {
        //                 uni.showToast({
        //                     title: res.message,
        //                     icon: 'error',
        //                     duration: 1500
        //                 });
        //             }

        //             console.log(res);
        //         })
        //         .catch((err) => {
        //             console.log(err);
        //         });
        // }
    }
};
</script>
<style lang="scss" scoped>
	.templateBox {
		padding: 20rpx;
		.template-list {
			.template-list-column {
				background-color: #FFFFFF;
				border-radius: 16rpx;
				margin-bottom: 20rpx;
				padding: 20rpx 40rpx 20rpx 20rpx;
				display: flex;
				align-items: center;
				justify-content: space-between;
				.template-list-column-right {
					.template-image {
						width: 28rpx;
						height: 28rpx;
					}
				}
				.template-list-column-left {
					display: flex;
					align-items: center;
					.template-image {
						width: 64rpx;
						height: 64rpx;
					}
					.template-content {
						padding-left: 20rpx;
						.template-name {
							font-size: 28rpx;
							font-weight: 500;
							color: #333333;
						}
						.template-num {
							font-size: 26rpx;
							font-weight: 400;
							color: #999999;
							padding-top: 14rpx;
						}
						.template-company {
							font-size: 26rpx;
							font-weight: 400;
							color: #999999;
							padding-top: 14rpx;
						}
					}
				}
			}
		}
	}
.title {
    font-size: 28rpx;
    font-weight: 500;
    color: #333333;
    padding: 20rpx 20rpx 0 20rpx;
}
.tips {
	padding: 0 20rpx 14rpx 20rpx;
	font-size: 26rpx;
	font-weight: 400;
	color: #999999;
}
.tab-list {
	margin: 20rpx;
	background-color: #FFFFFF;
	border-radius: 16rpx;
	padding: 12rpx 30rpx;
	display: flex;
	flex-wrap: wrap;
	align-items: center;
	justify-content: space-between;
	.tab-column {
		width: 310rpx;
		margin: 12rpx 0;
		background: #F6F6F6;
		border-radius: 32rpx;
		border: 2rpx solid #F6F6F6;
		&.active {
			background-color: #EEF6FF;
			border: 2rpx solid #3B95FA;
			.tab-text {
				color: #3B95FA;
			}
		}
		.tab-text {
			padding: 14rpx 0;
			text-align: center;
			font-size: 26rpx;
			font-weight: 400;
			color: #333333;
		}
	}
}
.picker {
    background-color: #fff;
    display: flex;
    justify-content: space-between;
    align-items: center;
    font-size: 30rpx;
    font-weight: 400;
    box-sizing: border-box;
    padding: 0 33rpx;
    height: 96rpx;
}

.valueContainer {
    display: flex;
    justify-content: space-between;
    align-items: center;
}

.arrowImg {
    width: 46rpx;
    height: 46rpx;
}

.templateImg {
    display: block;
    width: 537rpx;
    margin: 20rpx auto;
}
.template-notice {
    color: #ff9515;
    font-size: 24rpx;
    margin: 20rpx 33rpx;
}
</style>
