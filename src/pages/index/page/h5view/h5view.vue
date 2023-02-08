<template>
    <block>
        <web-view :src="url"></web-view>
    </block>
</template>

<script>
// pages/index/page/h5view/h5view.js
export default {
    data() {
        return {
            url: ''
        };
    }
    /**
     * 生命周期函数--监听页面加载
     */,
    onLoad: function (options) {
        // console.log('webview url-----', options.url)
        if (options.url) {
            this.setData({
                url: decodeURIComponent(options.url)
            });
        }
    },
    /**
     * 生命周期函数--监听页面显示
     */
    onShow: function () {},
    methods: {}
};
</script>
<style>
/* pages/index/page/h5view/h5view.wxss */
</style>
