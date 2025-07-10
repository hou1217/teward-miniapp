export default [
  {
    path: 'verify/verify',
    style: {
      navigationBarTextStyle: 'black',
      navigationBarBackgroundColor: '#FFF',
      enablePullDownRefresh: false,
      navigationBarTitleText: '验证',
      usingComponents: {
        basic: 'plugin://captcha/basic'
      }
    }
  }
]
