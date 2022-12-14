import Store from '@/libs/wxstore.js';
const outStore = new Store({
    state: {
        grayMap: null,
        mobile: null,
        userInfo: null,
        sessionKey: null,
        openID: null,
        unionID: null,
        userLastPrinter: uni.getStorageSync('userLastPrinter') ? uni.getStorageSync('userLastPrinter') : null,
        connectedPrinter: null,
        userName: null,
        userId: null,
        bindShopSwitch: true,
        keepAlived: uni.getStorageSync('keepAlived') ? uni.getStorageSync('keepAlived').keepAlived : true
    },
    methods: {
        copyValue(event) {
            uni.setClipboardData({
                data: event.currentTarget.dataset.value
            });
        },

        makePhoneCall(event) {
            console.log(getApp().globalData.userSystem);

            if (getApp().globalData.userSystem.indexOf('IOS') != -1) {
                uni.makePhoneCall({
                    phoneNumber: event.currentTarget.dataset.value
                });
            } else {
                uni.showModal({
                    title: '',
                    content: event.currentTarget.dataset.value,
                    confirmText: '拨打',
                    cancelColor: '#333333',
                    confirmColor: '#0699EE',
                    success: (res) => {
                        if (res.confirm) {
                            uni.makePhoneCall({
                                phoneNumber: event.currentTarget.dataset.value
                            });
                        }
                    }
                });
            }
        }
    }
});
export default outStore;
