import { CON_ENV, env } from '@/config/env'
// 小程序版本号
export const VERSION = 'V3.1225.0'
const TAG = uni.getStorageSync('TAGValue') || 'kdgjv312250dev'
export const ENV_CONFIG = {
  [CON_ENV.PRO]: {
    baseUrl: 'https://yddapp.zto.com',
    userCenterCaptchaImageUrl: 'https://mapi.zto.com',
    userCenterUrl: 'https://hdgateway.zto.com',
    wayBillUrl: 'https://eprint.zto.com/billTrack/index.html',
    uploadUrl: 'https://keeper.zto.com',
    adBaseUrl: 'https://ad-putting.gw.zt-express.com',
    newBillOrigin: 'https://steward-new-bill.zto.com',
    pddUrlDecrypt: 'https://kdgjpdd.zt-express.com',
    alipaySecretUrl: 'https://honest.zt-express.com/zfbUser',
    ZFSPARAMS: {
      Appid: 'ztZRRCgPS_XuCOjRFVv5D6zA',
      SDAppid: 'zt5KKDQDIuWUyBDHxk1J2MbQ',
      kdgjAppid: 'ztSOMbnydtXn-eXtVVpUy_eA',
      kdgjPublicAppid: 'DFS1788403126613073921',
      HostName: 'https://fs.zto.com',
      printEnv: 'prod',
      isvCode: 'sjfwpt20220117085743742770'
    },
    ztoOpenId: '',
    pcHost: 'https://yundadan.zto.com',
    yearShareUrl: 'https://yundadan-im-extend.zto.com/business-festival/index',
    pageUrl: 'https://vip.zto.com',
    exstendH5: 'https://yundadan-im-extend.zto.com'
  },
  [CON_ENV.TEST]: {
    baseUrl: 'https://kdgjxcx.gw-test.ztosys.com',
    userCenterCaptchaImageUrl: 'https://mapi-test.zt-express.com',
    userCenterUrl: 'https://collapsar-test.zt-express.com',
    wayBillUrl: 'https://eprint.zto.com/billTrack/index.html',
    // uploadUrl: 'https://ksgj.test.ztosys.com',
    uploadUrl: 'https://ydd-web-new-base-kdgj.test.ztosys.com',
    adBaseUrl: 'https://ad-putting.gw-test.ztosys.com',
    newBillOrigin: 'https://steward-new-bill.test.ztosys.com',
    pddUrlDecrypt: 'https://kdgjpdd.zt-express.com',
    alipaySecretUrl: 'https://contract-approval-h5.test.ztosys.com/zfbUser',
    ZFSPARAMS: {
      Appid: 'DFS1432154593317392385',
      SDAppid: 'DFS1402447223386099713',
      kdgjAppid: 'DFS1434695468978962433',
      kdgjPublicAppid: 'DFS1788402839873097729',
      HostName: 'https://fs.test.ztosys.com',
      printEnv: 'test',
      isvCode: 'sjfwpt20220117085817975816'
    },
    pcHost: 'https://yundadan.test.ztosys.com',
    yearShareUrl: `https://${TAG}-exsteward-im-extend-dme.test.ztosys.com/business-festival/index`,
    pageUrl: 'https://base-exsteward-dme.test.ztosys.com',
    exstendH5: 'https://base-exsteward-im-extend-dme.test.ztosys.com',
    TAG
  },
  [CON_ENV.DEV]: {
    baseUrl: 'https://kdgjxcx.gw-dev.ztosys.com',
    userCenterCaptchaImageUrl: 'https://mapi-test.zt-express.com',
    userCenterUrl: 'https://collapsar-test.zt-express.com',
    wayBillUrl: 'https://eprint.zto.com/billTrack/index.html',
    // uploadUrl: 'https://ksgj.test.ztosys.com',
    uploadUrl: 'https://ydd-web-new-base-kdgj.test.ztosys.com',
    adBaseUrl: 'https://ad-putting.gw-test.ztosys.com',
    newBillOrigin: 'https://steward-new-bill.test.ztosys.com',
    pddUrlDecrypt: 'https://kdgjpdd.zt-express.com',
    alipaySecretUrl: 'https://contract-approval-h5.test.ztosys.com/zfbUser',
    ZFSPARAMS: {
      Appid: 'DFS1432154593317392385',
      SDAppid: 'DFS1402447223386099713',
      kdgjAppid: 'DFS1434695468978962433',
      kdgjPublicAppid: 'DFS1788402839873097729',
      HostName: 'https://fs.test.ztosys.com',
      printEnv: 'test',
      isvCode: 'sjfwpt20220117085817975816'
    },
    pcHost: 'https://yundadan.test.ztosys.com',
    yearShareUrl: `https://${TAG}-exsteward-im-extend-dme.test.ztosys.com/business-festival/index`,
    pageUrl: 'https://base-exsteward-dme.test.ztosys.com',
    exstendH5: 'https://base-exsteward-im-extend-dme.test.ztosys.com',
    TAG
  },
  [CON_ENV.BASE]: {
    baseUrl: 'https://kdgjxcx.gw-test.ztosys.com',
    userCenterCaptchaImageUrl: 'https://mapi-test.zt-express.com',
    userCenterUrl: 'https://collapsar-test.zt-express.com',
    wayBillUrl: 'https://eprint.zto.com/billTrack/index.html',
    // uploadUrl: 'https://ksgj.test.ztosys.com',
    uploadUrl: 'https://ydd-web-new-base-kdgj.test.ztosys.com',
    adBaseUrl: 'https://ad-putting.gw-test.ztosys.com',
    newBillOrigin: 'https://steward-new-bill.test.ztosys.com',
    pddUrlDecrypt: 'https://kdgjpdd.zt-express.com',
    alipaySecretUrl: 'https://contract-approval-h5.test.ztosys.com/zfbUser',
    ZFSPARAMS: {
      Appid: 'DFS1432154593317392385',
      SDAppid: 'DFS1402447223386099713',
      kdgjAppid: 'DFS1434695468978962433',
      kdgjPublicAppid: 'DFS1788402839873097729',
      HostName: 'https://fs.test.ztosys.com',
      printEnv: 'test',
      isvCode: 'sjfwpt20220117085817975816'
    },
    pcHost: 'https://yundadan.test.ztosys.com',
    yearShareUrl: `https://${TAG}-exsteward-im-extend-dme.test.ztosys.com/business-festival/index`,
    pageUrl: 'https://base-exsteward-dme.test.ztosys.com',
    exstendH5: 'https://base-exsteward-dme.test.ztosys.com',
    TAG
  },
  [CON_ENV.TEST3]: {
    baseUrl: 'https://kdgjfat2-test.zto.com',
    userCenterCaptchaImageUrl: 'https://mapi-test.zt-express.com',
    userCenterUrl: 'https://collapsar-test.zt-express.com',
    wayBillUrl: 'https://eprint.zto.com/billTrack/index.html',
    uploadUrl: 'https://kdgj-fat2.zto.com',
    adBaseUrl: 'https://ad-putting.gw-test.ztosys.com',
    newBillOrigin: 'https://steward-new-bill.test.ztosys.com',
    pddUrlDecrypt: 'https://kdgjpdd.zt-express.com',
    alipaySecretUrl: 'https://contract-approval-h5.test.ztosys.com/zfbUser',
    ZFSPARAMS: {
      Appid: 'DFS1432154593317392385',
      SDAppid: 'DFS1402447223386099713',
      kdgjAppid: 'DFS1434695468978962433',
      kdgjPublicAppid: 'DFS1788402839873097729',
      HostName: 'https://fs.test.ztosys.com',
      printEnv: 'test',
      isvCode: 'sjfwpt20220117085817975816'
    },
    pcHost: 'https://yundadan2.test.ztosys.com',
    yearShareUrl: `https://${TAG}-exsteward-im-extend-dme.test.ztosys.com/business-festival/index`,
    pageUrl: 'https://base-exsteward-dme.test.ztosys.com',
    exstendH5: 'https://base-exsteward-im-extend-dme.test.ztosys.com',
    TAG
  },
  [CON_ENV.MOCK]: {
    baseUrl: '',
    userCenterCaptchaImageUrl: 'http://yapi.dev.ztosys.com/mock/2334',
    userCenterUrl: 'http://yapi.dev.ztosys.com/mock/2334',
    wayBillUrl: 'https://eprint.zto.com/billTrack/index.html',
    uploadUrl: 'http://yapi.dev.ztosys.com/mock/2334',
    adBaseUrl: 'http://yapi.dev.ztosys.com/mock/2334',
    newBillOrigin: 'http://yapi.dev.ztosys.com/mock/2334',
    pddUrlDecrypt: 'https://kdgjpdd.zt-express.com',
    alipaySecretUrl: 'https://contract-approval-h5.test.ztosys.com/zfbUser',
    ZFSPARAMS: {
      Appid: 'DFS1432154593317392385',
      SDAppid: 'DFS1402447223386099713',
      kdgjAppid: 'DFS1434695468978962433',
      kdgjPublicAppid: 'DFS1788402839873097729',
      HostName: 'https://fs.test.ztosys.com',
      printEnv: 'test',
      isvCode: 'sjfwpt20220117085817975816'
    },
    pcHost: 'https://yundadan.test.ztosys.com',
    yearShareUrl: `https://${TAG}-exsteward-im-extend-dme.test.ztosys.com/business-festival/index`,
    pageUrl: 'https://base-exsteward-dme.test.ztosys.com',
    exstendH5: 'https://base-exsteward-im-extend-dme.test.ztosys.com',
    TAG
  },
  [CON_ENV.PRE]: {
    baseUrl: 'https://yddapp.zto.com',
    userCenterCaptchaImageUrl: 'https://mapi.zto.com',
    userCenterUrl: 'https://hdgateway.zto.com',
    wayBillUrl: 'https://eprint.zto.com/billTrack/index.html',
    uploadUrl: 'https://keeper.zto.com',
    adBaseUrl: 'https://ad-putting.gw.zt-express.com',
    newBillOrigin: 'https://steward-new-bill.zto.com',
    pddUrlDecrypt: 'https://kdgjpdd.zt-express.com',
    alipaySecretUrl: 'https://honest.zt-express.com/zfbUser',
    ZFSPARAMS: {
      Appid: 'ztZRRCgPS_XuCOjRFVv5D6zA',
      SDAppid: 'zt5KKDQDIuWUyBDHxk1J2MbQ',
      kdgjAppid: 'ztSOMbnydtXn-eXtVVpUy_eA',
      kdgjPublicAppid: 'DFS1788403126613073921',
      HostName: 'https://fs.zto.com',
      printEnv: 'prod',
      isvCode: 'sjfwpt20220117085743742770'
    },
    pcHost: 'https://yundadan.zto.com',
    yearShareUrl: 'https://yundadan-im-extend.zto.com/business-festival/index',
    exstendH5: 'https://yundadan-im-extend.zto.com',
    pageUrl: 'https://vip.zto.com'
  }
}[env.env]

let client
// #ifdef MP-WEIXIN
client = 'weixin'
// #endif
// #ifdef MP-ALIPAY
client = 'alipay'
// #endif
export const clientType = client
export const CONTENT_TYPE = 'application/x-www-form-urlencoded; charset=UTF-8'
