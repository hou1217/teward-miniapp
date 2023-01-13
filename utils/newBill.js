import { newBillOrigin } from './service.js';
import dayjs from 'dayjs'
// const moment = require('@/libs/moment.js');

const app = getApp();

const getUserName = () => {
    return app.globalData.store.getters.userName;
};

const initNewBillInfo = () => {
    const currentDate = dayjs(new Date()).format('YYYY-MM-DD');
    const userName = getUserName();
    uni.setStorageSync(userName, {
        date: currentDate
    });
};

const withoutShowHandler = () => {
    // 取本地存储，判断今天是已经开启过了
    const userName = getUserName();
    const newBillInfo = uni.getStorageSync(userName); // 有存储数据信息，则进一步判断

    if (newBillInfo) {
        //  如果当前日期和存储日期是同一天，说明已经存储过
        if (dayjs(new Date()).isSame(newBillInfo.date, 'day')) {
            return false;
        } else {
            // 否则更新存储信息
            initNewBillInfo();
            return true;
        }
    } else {
        // 没有任何存储数据，初试化存储，并返回未存储过状态值true
        initNewBillInfo();
        return true;
    }
};

const isGrayNewBill = () => {
    if (app.globalData.store.getters.grayMap) {
        return app.globalData.store.getters.grayMap.summary;
    }

    return false;
};

const getFromType = () => {
    if (app.globalData.query) {
        // 短信:message 公众号：official
        return app.globalData.query.from || 'wx';
    } // 默认返回兜底标识wx

    return 'wx';
};

export const tryGoToNewBill = (absoluteShow) => {
    const baseUrl = newBillOrigin;
    const fromType = getFromType(); // 短信:message 公众号：official

    console.log('微信启动来源标识', fromType, app.globalData.store.getters);
    const query = `from=${fromType}&openid=${app.globalData.store.getters.openID}&unionid=${app.globalData.store.getters.unionID}&xToken=${app.globalData.store.getters.xToken}&username=${app.globalData.store.getters.userName}`;
    const newBillUrl = `${baseUrl}?${query}`; // 灰度值判断

    const isGray = isGrayNewBill();
    if (!isGray) return; // 当前日期是否已经显示过了

    const isWithoutShow = withoutShowHandler(); // 绝对需要显示的

    if (absoluteShow) {
        uni.navigateTo({
            url: `/pages/index/page/h5view/h5view?url=${encodeURIComponent(newBillUrl)}`
        });
    } else if (isGray && isWithoutShow) {
        uni.navigateTo({
            url: `/pages/index/page/h5view/h5view?url=${encodeURIComponent(newBillUrl)}`
        });
    }
};
