<template>
    <view class="container">
        <scroll-view :scroll-y="true">
            <view class="trendsItem" v-for="(item, index) in messList" :key="index">
                <view class="trendsTime">{{ item.time }}</view>

                <view class="trendsContent" @tap="toViewDetail" :data-url="item.content">
                    <view :class="item.link && item.link.length > 0 ? 'trendsText trendsTextHasImg' : 'trendsText'">{{ item.title }}</view>
                    <image v-if="item.link && item.link.length > 0" class="trendsImg" :src="item.link"></image>
                </view>
            </view>
        </scroll-view>
    </view>
</template>

<script>
import { queryNotice } from '../../../../utils/service';
const app = getApp();
export default {
    data() {
        return {
            messList: [
                // {
                //   time: 1573182704947,
                //   text: '7月12日凌晨2点-4点本不可登录，需要更新版，很抱歉影响您的使用,7月12日凌晨2点-4点本不可登录，需要更新版，很抱歉影响您的使用',
                //   imgUrl: '/pages/images/hobby-guide.png'
                // }
            ],

            page: {
                current: 1,
                pageSize: 5,
                totalPage: 1
            },

            current: ''
        };
    }
    /**
     * 生命周期函数--监听页面加载
     */,
    onLoad: function (options) {
        this.getNotice(this.page.current, this.page.pageSize);
    },
    /**
     * 生命周期函数--监听页面显示
     */
    onShow: function () {},
    /**
     * 监听用户上拉触底事件
     */
    onReachBottom() {
        console.log('下拉触发了');
        let current = this.page.current;

        if (current < this.page.totalPage) {
            this.setData({
                current: current + 1
            });
            this.getNotice(current + 1, this.page.pageSize);
        } else {
        }
    },
    methods: {
        /**
         * 详情跳转
         */
        toViewDetail(e) {
            if (e.currentTarget.dataset.url) {
                uni.navigateTo({
                    url: '/pages/index/page/h5view/h5view?url=' + encodeURIComponent(e.currentTarget.dataset.url)
                });
            }
        },

        /**
         * 数据函数处理
         * @param data
         */
        dataHandle(data) {
            let { messList } = { ...this };
            messList = messList.concat(
                data.map((item, key, arr) => {
                    item.time = this.timeHandle(item.createon);
                    return item;
                })
            );
            console.log(messList);
            this.setData({
                messList
            });
        },

        /**
         * 时间显示处理
         * @param t
         * @returns {string}
         */
        timeHandle(t) {
            const day = new Date().getTime();
            const year = new Date().getFullYear();
            const customTime = new Date(t);
            const customtimes = customTime.getTime();
            const customYear = customTime.getFullYear();
            const customMonth = customTime.getMonth() + 1;
            const customDate = customTime.getDate();
            const customHours = customTime.getHours();
            const customMinute = customTime.getMinutes();

            if (year !== customYear) {
                return `${customYear}年${customMonth}月${customDate} ${customHours}:${customMinute}`;
            } else if (day - customtimes > 172800000) {
                return `${customMonth}月${customDate}日 ${customHours}:${customMinute}`;
            } else if (86400000 < day - customtimes && day - customtimes < 172800000) {
                return `昨日 ${customHours}:${customMinute}`;
            } else {
                return `今日 ${customHours}:${customMinute}`;
            }
        },

        /**
         * 获取公告信息列表
         */
        getNotice(current, pageSize) {
            queryNotice({
                current: current,
                pageSize: pageSize,
                type: 2,
                isValid: null,
                isEffective: 3
            })
                .then((res) => {
                    console.log('获取公告信息成功', res);

                    if (res.status) {
                        this.dataHandle(res.list);
                        const page = {
                            current: current,
                            pageSize: pageSize,
                            totalPage: Math.ceil(res.total / res.pageSize)
                        };
                        this.setData({
                            page
                        });
                    }
                })
                .catch((err) => {
                    console.error(err);
                });
        }
    }
};
</script>
<style>
.container {
    padding-bottom: 30rpx;
}

.trendsItem {
    width: 690rpx;
    padding: 2rpx 30rpx;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
}

.trendsTime {
    font-size: 24rpx;
    color: #999999;
    margin: 30rpx 0 20rpx 0;
}
.trendsContent {
    box-sizing: border-box;
    width: 690rpx;
    height: 171rpx;
    background-color: #ffffff;
    border-radius: 20rpx;
    font-size: 30rpx;
    color: #333333;
    display: flex;
    justify-content: flex-start;
    align-items: center;
    padding: 36rpx;
}

.trendsText {
    display: -webkit-box;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 2;
    overflow: hidden;
    width: 618rpx;
}
.trendsTextHasImg {
    width: 470rpx;
}

.trendsImg {
    width: 154rpx;
    height: 120rpx;
}
</style>
