<template>
    <view>
        <view class="mask"></view>
        <view class="calendar">
            <view class="ope">
                <view class="ope_false">取消</view>
                <view class="time_type">选择开始时间</view>
                <view class="ope_true">确定</view>
            </view>
            <view class="week" v-for="(item, index) in weeks" :key="index">{{ item }}</view>
            <scroll-view :scroll-y="true" class="months_box">
                <view class="month">
                    <view class="left" @tap.stop.prevent="onLeft">
                        <image class="arrow_l" src="/static/pages/components/images/larrow.png"></image>
                    </view>
                    {{ year }}年{{ month }}月
                    <view v-if="year === curr_year && month === curr_month" class="right">
                        <image class="arrow_r" src="/static/pages/components/images/left-arrow.png"></image>
                    </view>
                    <view v-else class="right" @tap.stop.prevent="onRight">
                        <image class="arrow_r" src="/static/pages/components/images/larrow.png"></image>
                    </view>
                </view>
                <block v-for="(item, index) in months" :key="index">
                    <view class="days" :style="index == 0 ? 'margin-left:' + marLet + 'rpx;' : ''" :data-index="index" @tap.stop.prevent="selectDay">
                        <view
                            :class="
                                (start === index ? 'start' : '') +
                                (end === index ? 'end' : '') +
                                ' ' +
                                (year === curr_year && month === curr_month && item === curr_day ? 'curr' : '')
                            "
                        >
                            {{ year === curr_year && month === curr_month && item === curr_day ? '今天' : item }}
                        </view>
                    </view>
                </block>
            </scroll-view>
        </view>
    </view>
</template>

<script>
export default {
    data() {
        return {
            weeks: ['日', '一', '二', '三', '四', '五', '六'],
            months: [],
            start: -1,
            end: -1,
            year: 2018,
            month: 9,
            curr_year: 2018,
            curr_month: 9,
            curr_day: 8,
            first_week: 6,
            last_day: 0,
            marLet: ''
        };
    },
    props: {},
    methods: {
        onLoad: function () {
            this.dataTime();
            this.judge_last_day_and_first_week(this.year, this.month);
            this.getMonths();
        },
        dataTime: function () {
            const date = new Date(); // 获取现今年份

            let year = date.getFullYear(); // 获取现今月份

            let month = date.getMonth() + 1; // 获取今日日期

            let curr_day = date.getDate();
            this.setData({
                year: year,
                month: month,
                curr_year: year,
                curr_month: month,
                curr_day: curr_day
            });
        },
        judge_last_day_and_first_week: function (year, month) {
            // 最后一天是几号
            let lastDay = new Date(year, month, 0);
            let last_day = lastDay.getDate(); // 第一天是星期几

            let firstDay = new Date(year, month - 1, 1);
            let first_week = firstDay.getDay();
            this.setData({
                last_day: last_day,
                first_week: first_week
            });
        },
        //根据得到今月的最后一天日期遍历 得到所有日期
        getMonths: function () {
            let months = [];

            for (var i = 1; i < this.last_day + 1; i++) {
                months.push(i);
            }

            this.setData({
                months: months,
                marLet: ((uni.getSystemInfoSync().windowWidth * 2) / 7) * this.first_week
            });
            console.log(this.months);
        },
        selectDay: function (e) {
            this.setData({
                start: parseInt(e.currentTarget.dataset.index)
            });
        },
        onLeft: function () {
            this.setData({
                month: this.month === 1 ? 12 : this.month - 1,
                year: this.month === 1 ? this.year - 1 : this.year
            });
            this.judge_last_day_and_first_week(this.year, this.month);
            this.getMonths();
        },
        onRight: function () {
            this.setData({
                month: this.month === 12 ? 1 : this.month + 1,
                year: this.month === 12 ? this.year + 1 : this.year
            });
            this.judge_last_day_and_first_week(this.year, this.month);
            this.getMonths();
        }
    }
};
</script>
<style>
.calendar {
    position: fixed;
    bottom: 0;
    left: 0;
    right: 0;
    z-index: 40;
    background-color: #fff;
    transition: all 0.3s;
}
.ope {
    line-height: 80rpx;
    font-size: 28rpx;
    border-bottom: 1px solid #e6e6e6;
}
.days,
.week,
.time_type,
.ope_true,
.ope_false {
    display: inline-block;
    vertical-align: middle;
    text-align: center;
}

.ope_true,
.ope_false {
    width: 110rpx;
}
.ope_true {
    color: #0659EE;
}
.ope_false {
    color: #666;
}
.time_type {
    color: #000;
    width: calc(100% - 220rpx);
}
.days,
.week {
    width: calc(100% / 7);
    color: #333;
    font-size: 22rpx;
    line-height: 60rpx;
}
.months_box {
    height: 422rpx;
}
.month {
    position: relative;
    line-height: 60rpx;
    width: calc(100% - 60rpx);
    margin: 0 30rpx;
    text-align: center;
    border-radius: 8rpx;
    color: #000;
    font-size: 24rpx;
    background-color: #f2f2f2;
}
.left,
.right {
    position: absolute;
    top: 0;
    width: 60rpx;
    height: 60rpx;
}
.left {
    left: 33%;
}
.right {
    right: 33%;
}
.arrow_l,
.arrow_r {
    position: absolute;
    top: 50%;
    left: 50%;
    margin: -15rpx 0 0 -12rpx;
    width: 24rpx;
    height: 30rpx;
}
.arrow_l {
    transform: rotate(180deg);
}
.curr {
    color: #0659EE;
}
.start,
.end {
    width: 60rpx;
    height: 60rpx;
    border-radius: 50%;
    color: #fff;
    margin: 0 auto;
}
.start {
    background-color: #0659EE;
}
.end {
    background-color: #ff8a00;
}
</style>
