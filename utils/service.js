import regeneratorRuntime from '../libs/regenerator'
import { dto } from '@/utils/userDto.js'
import { systemExpresses } from '../service/data'
const { zcat } = require('./zcat.uni.min.js')
const CONTENT_TYPE = 'application/x-www-form-urlencoded; charset=UTF-8'
export const ENV = 'test'
const baseUrl = {
<<<<<<< HEAD
  dev: 'https://kdgjxcx.gw-dev.ztosys.com',
  // test: 'https://kdgj2.test.ztosys.com',
  test: 'https://kdgjxcx.gw-test.ztosys.com',
  test2: 'https://kdgjxcx.gw-test.ztosys.com',
  pro: 'https://yddapp.zto.com',
  mock: 'http://yapi.dev.ztosys.com/mock/2334'
}[ENV];
const userCenterCaptchaImageUrl = {
  dev: 'https://mapi-test.zto.cn',
  test: 'https://mapi-test.zto.cn',
  test2: 'https://mapi-test.zto.cn',
  pro: 'https://mapi.zto.com',
  mock: 'http://yapi.dev.ztosys.com/mock/2334'
}[ENV];
const userCenterUrl = {
  dev: 'http://10.9.35.55:8080',
  test: 'http://10.9.35.55:8080',
  test2: 'http://10.9.35.55:8080',
  pro: 'https://hdgateway.zto.com',
  mock: 'http://yapi.dev.ztosys.com/mock/2334'
}[ENV];
const bsUrl = {
  dev: 'http://10.9.35.91',
  test: 'http://10.9.35.91',
  test2: 'http://10.9.35.91',
  pro: 'https://yundadan.zto.com',
  mock: 'http://yapi.dev.ztosys.com/mock/2334'
}[ENV];
const buriedPointUrl = {
  dev: 'http://10.9.44.74:8080',
  test: 'http://10.9.44.74:8080',
  test2: 'http://10.9.44.74:8080',
  pro: 'https://bpgateway.zto.com',
  mock: 'http://yapi.dev.ztosys.com/mock/2334'
}[ENV];
export const wayBillUrl = {
  // dev: 'http://10.10.129.116:8080/index.html',//本地测试
  dev: 'https://eprint.zto.com/billTrack/index.html',
  pro: 'https://eprint.zto.com/billTrack/index.html',
  test: 'https://eprint.zto.com/billTrack/index.html',
  test2: 'https://eprint.zto.com/billTrack/index.html',
  mock: 'http://yapi.dev.ztosys.com/mock/2334'
}[ENV];
export const uploadUrl = {
  dev: 'https://keeper.zto.com',
  pro: 'https://keeper.zto.com',
  test: 'https://keeper.zto.com',
  test2: 'https://keeper.zto.com',
  mock: 'http://yapi.dev.ztosys.com/mock/2334'
}[ENV]; //广告中心接口域名

export const adBaseUrl = {
  pro: 'https://ad-putting.gw.zt-express.com',
  test: 'https://ad-putting.gw-test.ztosys.com',
  test2: 'https://ad-putting.gw-test.ztosys.com',
  dev: 'https://ad-putting.gw-test.ztosys.com',
  mock: 'http://yapi.dev.ztosys.com/mock/2334'
}[ENV]; // 年度账单H5域名

export const newBillOrigin = {
  pro: 'https://steward-new-bill.zto.com',
  test: 'https://steward-new-bill.test.ztosys.com',
  test2: 'https://steward-new-bill.test.ztosys.com',
  // test: 'http://10.10.137.83:8080',
  dev: 'https://steward-new-bill.kf.ztosys.com',
  mock: 'http://yapi.dev.ztosys.com/mock/2334'
}[ENV]; // 获取店铺的对接链接
export const pddUrlDecrypt = {
  pro: 'https://kdgjpdd.zt-express.com',
  // test: 'https://ksgj.test.ztosys.com',
  test: 'https://kdgjpdd.zt-express.com',
  test2: 'https://kdgjpdd.zt-express.com',
  dev: 'https://kdgjpdd.zt-express.com',
  mock: 'https://kdgjpdd.zt-express.com'
}[ENV]; // 年度账单H5域名
export const getShopLink = (platform, userid) => {
  const link = `${bsUrl}/authForMini?platform=` + platform + '&user=' + userid + '&token=' + dto.getUserDto.xToken;
  return link;
};

function invokeAsync(url, params) {
  return new Promise((resolve, reject) => {
    const context = {
      url: url,
      ...params,
      success: function (res) {
        if (res.data && res.data.statusCode === 'S208') {
          uni.hideLoading();
          wxLogin()
            .then((resWxLogin) => miniappLogin(resWxLogin))
            .then(async (resMiniLogin) => {
              // debugger
              if (!resMiniLogin) {
                uni.showModal({
                  title: '温馨提示',
                  content: '登录后才可进行更多操作，请登录',
                  cancelText: '暂不登录',
                  confirmText: '立即登录',
                  cancelColor: '#333333',
                  confirmColor: '#3B95FA',
                  success: function (res) {
                    if (res.confirm) {
                      uni.navigateTo({
                        url: '/pages/authorization/authorization'
                      });
                    }
                  }
                });
                return false;
              } // debugger
              // 初始化页面，尝试唤起年度账单
              resolve(res.data);
            });
          // uni.showModal({
          //     title: '温馨提示',
          //     content: '登录后才可进行更多操作，请登录',
          //     cancelText: '暂不登录',
          //     confirmText: '立即登录',
          //     cancelColor: '#333333',
          //     confirmColor: '#3B95FA',
          //     success: function (res) {
          //         if (res.confirm) {
          //             uni.navigateTo({
          //                 url: '/pages/authorization/authorization'
          //             });
          //         }
          //     }
          // });
        } else {
          resolve(res.data);
        }
      },
      fail: function (err) {
        reject(err);
      }
    };
    console.log('[wx.request] ', url, params);
    uni.request(context);
  });
}

function invokeAuthenticate(url, params, version) {
  const userDto = dto.getUserDto;
  params.data['unionid'] = userDto.unionid;
  params.method = 'POST';

  if (userDto && userDto.openid && userDto.openid != undefined && userDto.openid != 'undefined') {
    params.data['openid'] = userDto.openid;
    params.header = {
      'content-type': CONTENT_TYPE,
      'X-Token': userDto.xToken,
      'clientsource': 'miniApp'
    };
    if (ENV === 'test2') {
      params.header['x-dubbo-tag'] = 'fat2'
=======
    dev: 'https://kdgjxcx.gw-dev.ztosys.com',
    // test: 'https://kdgj2.test.ztosys.com',
	test: 'https://kdgjxcx.gw-test.ztosys.com',
	test2: 'https://kdgjxcx.gw-test.ztosys.com',
    pro: 'https://yddapp.zto.com',
    mock: 'http://yapi.dev.ztosys.com/mock/2334'
}[ENV]
const userCenterCaptchaImageUrl = {
    dev: 'https://mapi-test.zto.cn',
    test: 'https://mapi-test.zto.cn',
	test2: 'https://mapi-test.zto.cn',
    pro: 'https://mapi.zto.com',
    mock: 'http://yapi.dev.ztosys.com/mock/2334'
}[ENV]
const userCenterUrl = {
    dev: 'http://10.9.35.55:8080',
    test: 'http://10.9.35.55:8080',
	test2: 'http://10.9.35.55:8080',
    pro: 'https://hdgateway.zto.com',
    mock: 'http://yapi.dev.ztosys.com/mock/2334'
}[ENV]
const bsUrl = {
    dev: 'http://10.9.35.91',
    test: 'http://10.9.35.91',
	test2: 'http://10.9.35.91',
    pro: 'https://yundadan.zto.com',
    mock: 'http://yapi.dev.ztosys.com/mock/2334'
}[ENV]
const buriedPointUrl = {
    dev: 'http://10.9.44.74:8080',
    test: 'http://10.9.44.74:8080',
	test2: 'http://10.9.44.74:8080',
    pro: 'https://bpgateway.zto.com',
    mock: 'http://yapi.dev.ztosys.com/mock/2334'
}[ENV]
export const wayBillUrl = {
    // dev: 'http://10.10.129.116:8080/index.html',//本地测试
    dev: 'https://eprint.zto.com/billTrack/index.html',
    pro: 'https://eprint.zto.com/billTrack/index.html',
    test: 'https://eprint.zto.com/billTrack/index.html',
	test2: 'https://eprint.zto.com/billTrack/index.html',
    mock: 'http://yapi.dev.ztosys.com/mock/2334'
}[ENV]
export const uploadUrl = {
    dev: 'https://keeper.zto.com',
    pro: 'https://keeper.zto.com',
    test: 'https://keeper.zto.com',
	test2: 'https://keeper.zto.com',
    mock: 'http://yapi.dev.ztosys.com/mock/2334'
}[ENV] //广告中心接口域名

export const adBaseUrl = {
    pro: 'https://ad-putting.gw.zt-express.com',
    test: 'https://ad-putting.gw-test.ztosys.com',
	test2: 'https://ad-putting.gw-test.ztosys.com',
    dev: 'https://ad-putting.gw-test.ztosys.com',
    mock: 'http://yapi.dev.ztosys.com/mock/2334'
}[ENV] // 年度账单H5域名

export const newBillOrigin = {
    pro: 'https://steward-new-bill.zto.com',
    test: 'https://steward-new-bill.test.ztosys.com',
	test2: 'https://steward-new-bill.test.ztosys.com',
    // test: 'http://10.10.137.83:8080',
    dev: 'https://steward-new-bill.kf.ztosys.com',
    mock: 'http://yapi.dev.ztosys.com/mock/2334'
}[ENV] // 获取店铺的对接链接
export const pddUrlDecrypt = {
    pro: 'https://kdgjpdd.zt-express.com',
    // test: 'https://ksgj.test.ztosys.com',
	test: 'https://kdgjpdd.zt-express.com',
	test2: 'https://kdgjpdd.zt-express.com',
    dev: 'https://kdgjpdd.zt-express.com',
    mock: 'https://kdgjpdd.zt-express.com'
}[ENV] // 年度账单H5域名
export const getShopLink = (platform, userid) => {
    const link = `${bsUrl}/authForMini?platform=` + platform + '&user=' + userid + '&token=' + dto.getUserDto.xToken
    return link
}

function invokeAsync(url, params) {
    return new Promise((resolve, reject) => {
        const context = {
            url: url,
            ...params,
            success: function (res) {
				if (res.data && res.data.statusCode === 'S208') {
					uni.hideLoading()
					wxLogin()
					    .then(resWxLogin => miniappLogin(resWxLogin))
					    .then(async resMiniLogin => {
					        // debugger
					        if (!resMiniLogin) {
					            uni.showModal({
					                title: '温馨提示',
					                content: '登录后才可进行更多操作，请登录',
					                cancelText: '暂不登录',
					                confirmText: '立即登录',
					                cancelColor: '#333333',
					                confirmColor: '#3B95FA',
					                success: function (res) {
					                    if (res.confirm) {
					                        uni.navigateTo({ url: '/pages/authorization/authorization' })
					                    }
					                }
					            })
					            return false
					        } // debugger
					        // 初始化页面，尝试唤起年度账单
							resolve(res.data)
					    })
					// uni.showModal({
					//     title: '温馨提示',
					//     content: '登录后才可进行更多操作，请登录',
					//     cancelText: '暂不登录',
					//     confirmText: '立即登录',
					//     cancelColor: '#333333',
					//     confirmColor: '#3B95FA',
					//     success: function (res) {
					//         if (res.confirm) {
					//             uni.navigateTo({
					//                 url: '/pages/authorization/authorization'
					//             });
					//         }
					//     }
					// });
				} else {
					resolve(res.data)
				}
            },
            fail: function (err) {
                reject(err)
            }
        }
        console.log('[wx.request] ', url, params)
        uni.request(context)
    })
}

function invokeAuthenticate(url, params, version) {
    const userDto = dto.getUserDto
    params.data['unionid'] = userDto.unionid
    params.method = 'POST'

    if (userDto && userDto.openid && userDto.openid != undefined && userDto.openid != 'undefined') {
        params.data['openid'] = userDto.openid
        params.header = {
            'content-type': CONTENT_TYPE,
            'X-Token': userDto.xToken,
			'clientsource': 'miniApp'
        }
		if (ENV === 'test2') {
			params.header['x-dubbo-tag'] = 'fat2'
		}
        console.log('version:' + version)

        if (!version) {
            params.header['X-Ca-Version'] = '2'
        } else {
            params.header['X-Ca-Version'] = version
        }
>>>>>>> 55c1e08 (fix: 寄件码修海)
    }
    console.log('version:' + version);

<<<<<<< HEAD
    if (!version) {
      params.header['X-Ca-Version'] = '2';
    } else {
      params.header['X-Ca-Version'] = version;
    }
  }

  return invokeAsync(url, params);
}

function invokePermit(url, params, version) {
  const userDto = dto.getUserDto;

  if (userDto && userDto.openid && userDto.openid != undefined && userDto.openid != 'undefined') {
    params.data['openid'] = userDto.openid;
    params.data['unionid'] = userDto.unionid;
    params.method = 'POST';
    params.header = {
      'content-type': CONTENT_TYPE,
      'clientsource': 'miniApp'
    };
    if (ENV === 'test2') {
      params.header['x-dubbo-tag'] = 'fat2'
=======
    return invokeAsync(url, params)
}

function invokePermit(url, params, version) {
    const userDto = dto.getUserDto

    if (userDto && userDto.openid && userDto.openid != undefined && userDto.openid != 'undefined') {
        params.data['openid'] = userDto.openid
        params.data['unionid'] = userDto.unionid
        params.method = 'POST'
        params.header = {
            'content-type': CONTENT_TYPE,
			'clientsource': 'miniApp'
        }
		if (ENV === 'test2') {
			params.header['x-dubbo-tag'] = 'fat2'
		}
        if (version) {
            params.header['X-Ca-Version'] = version
        }
>>>>>>> 55c1e08 (fix: 寄件码修海)
    }
    if (version) {
      params.header['X-Ca-Version'] = version;
    }
  }

<<<<<<< HEAD
  return invokeAsync(url, params);
}

function invokePermitNoOpenid(url, params, _rm, version) {
  params.method = _rm ? 'GET' : 'POST';
  params.header = {
    'content-type': CONTENT_TYPE,
    'clientsource': 'miniApp'
  };
  if (ENV === 'test2') {
    params.header['x-dubbo-tag'] = 'fat2'
  }
  if (version) {
    params.header['X-Ca-Version'] = version;
  }

  return invokeAsync(url, params);
} // 获取级联数据

export const loadRegionData = () => {
  invokePermitNoOpenid(
    'https://platformapi.zto.com/get/basearea',
    {
      data: {}
    },
    'get'
  )
    .then((res) => {
      handleRegionData(res.result);
    })
    .catch((err) => {
      invokePermitNoOpenid(
        'https://platform.zto.com/get/basearea',
        {
          data: {}
        },
        'get'
      ).then((res) => {
        handleRegionData(res.result);
      });
    });
};
export const getToken = (url, params) => {
  const userDto = dto.getUserDto;

  if (userDto && userDto.openid && userDto.openid != undefined && userDto.openid != 'undefined') {
    return userDto.xToken;
  }

  return null;
};
=======
    return invokeAsync(url, params)
}

function invokePermitNoOpenid(url, params, _rm, version) {
    params.method = _rm ? 'GET' : 'POST'
    params.header = {
        'content-type': CONTENT_TYPE,
		'clientsource': 'miniApp'
    }
	if (ENV === 'test2') {
		params.header['x-dubbo-tag'] = 'fat2'
	}
    if (version) {
        params.header['X-Ca-Version'] = version
    }

    return invokeAsync(url, params)
} // 获取级联数据

export const loadRegionData = () => {
    invokePermitNoOpenid(
        'https://platformapi.zto.com/get/basearea',
        { data: {} },
        'get'
    )
        .then(res => {
            handleRegionData(res.result)
        })
        .catch(err => {
            invokePermitNoOpenid(
                'https://platform.zto.com/get/basearea',
                { data: {} },
                'get'
            ).then(res => {
                handleRegionData(res.result)
            })
        })
}
export const getToken = (url, params) => {
    const userDto = dto.getUserDto

    if (userDto && userDto.openid && userDto.openid != undefined && userDto.openid != 'undefined') {
        return userDto.xToken
    }

    return null
}
>>>>>>> 55c1e08 (fix: 寄件码修海)
// #ifdef MP
const fsm = uni.getFileSystemManager()
// #endif
const FILE_BASE_NAME = 'tmp_base64src' //自定义文件名

/** base64字符串图片数据处理
 *
 * @param {String} base64data
 * @param {Function} cb
 */

export const base64src = function (base64data, cb) {
<<<<<<< HEAD
  // 变量的解构赋值。正则表达式获取数据、格式
  const [, format, bodyData] = /data:image\/(\w+);base64,(.*)/.exec(base64data) || [];

  if (!format) {
    return new Error('ERROR_BASE64SRC_PARSE');
  } // 文件存储路径

  const filePath = `${wx.env.USER_DATA_PATH}/${FILE_BASE_NAME}.${format}`; // 字符串转字节流

  const buffer = uni.base64ToArrayBuffer(bodyData); // 写入磁盘
=======
    // 变量的解构赋值。正则表达式获取数据、格式
    const [, format, bodyData] = /data:image\/(\w+);base64,(.*)/.exec(base64data) || []

    if (!format) {
        return new Error('ERROR_BASE64SRC_PARSE')
    } // 文件存储路径

    const filePath = `${wx.env.USER_DATA_PATH}/${FILE_BASE_NAME}.${format}` // 字符串转字节流

    const buffer = uni.base64ToArrayBuffer(bodyData) // 写入磁盘
>>>>>>> 55c1e08 (fix: 寄件码修海)

  fsm.writeFile({
    filePath,
    data: buffer,
    encoding: 'binary',

<<<<<<< HEAD
    success() {
      cb(filePath);
    },

    fail() {
      return new Error('ERROR_BASE64SRC_WRITE');
    }
  });
};
export const handleRegionData = (data) => {
  data.forEach((item, i) => {
    if (item.text == '海外') {
      data.splice(i, 1);
    }

    if (item.text == '澳门特别行政区') {
      data[i] = {
        largeArea: '港澳台',
        children: [
          {
            text: '澳门半岛',
            value: 820100,
            children: [
              {
                text: '澳门半岛',
                value: 820100,
                children: []
              }
            ]
          },
          {
            text: '离岛',
            value: 820200,
            children: [
              {
                text: '离岛',
                value: 820200,
                children: []
              }
            ]
          }
        ],
        text: '澳门特别行政区',
        value: 820000
      };
    }
  });
  uni.setStorageSync('region', data);
}; // 加载远端 Unicode

export const loadUnicodeChr = (index) => {
  if (index > 10) {
    return;
  }

  queryUnicodeUrl()
    .then((res) => {
      uni.request({
        url: res || '',
        success: (res) => {
          console.log('加载远端UnicodeChr成功:', res);
          getApp().globalData.unicodeChrData = res.data;
        },
        fail: (res) => {
          setTimeout(() => {
            loadUnicodeChr(++index);
          }, 300);
        }
      });
    })
    .catch((err) => {
      setTimeout(() => {
        loadUnicodeChr(++index);
      }, 300);
    });
}; // 加载远端 Ascii

export const loadAnsicodeChr = (index) => {
  if (index > 10) {
    return;
  }

  queryAnsicodeUrl()
    .then((res) => {
      uni.request({
        url: res || '',
        success: (res) => {
          console.log('加载远端AnsicodeChr成功:', res);
          getApp().globalData.ansicodeChrData = res.data;
        },
        fail: (res) => {
          setTimeout(() => {
            loadAnsicodeChr(++index);
          }, 300);
        }
      });
    })
    .catch((err) => {
      setTimeout(() => {
        loadAnsicodeChr(++index);
      }, 300);
    });
}; // 获取Ansicode 文件 url

export const queryAnsicodeUrl = (params) => {
  return invokeAsync(`${baseUrl}/queryAnsicodeUrl`, {
    data: params
  });
}; // 获取Unicode 文件 url

export const queryUnicodeUrl = (params) => {
  return invokeAsync(`${baseUrl}/queryUnicodeUrl`, {
    data: params
  });
}; // 获取系统信息，判断是否支持蓝牙

export const loadSystemInfo = (app) => {
  uni.getSystemInfo({
    success: (res) => {
      console.log('获取系统信息成功', res);
      const system = res.system.toUpperCase();
      app.globalData.userSystem = system;
      app.globalData.supportBlue = uni.canIUse('openBluetoothAdapter');
    }
  });
}; // 获取各订单状态总数

export const queryOrderStatusTotal = (params) => {
  return invokeAuthenticate(`${baseUrl}/order_queryOrderStatusTotal`, {
    data: params
  });
}; // 获取我的订单列表

export const selectBillList = (params) => {
  return invokeAuthenticate(`${baseUrl}/orderSelectBillList`, {
    data: params
  });
}; // 获取异常订单列表

export const exceptionList = (params) => {
  return invokeAuthenticate(`${baseUrl}/pageReportAbnormal`, {
    data: params
  });
}; // 获取异常订单订单详情

export const getProblemOrderInfo = (params) => {
  return invokeAuthenticate(
    `${baseUrl}/queryMiniProblemByProblemId`,
    {
      data: params
    },
    '1'
  );
}; // 获取订单详情

export const selectOrderInfo = (params) => {
  return invokeAuthenticate(`${baseUrl}/orderSelectOrderInfo`, {
    data: params
  });
}; // 问题件详情接口

export const selectExceptionBillInfo = (params) => {
  return invokeAuthenticate(`${baseUrl}/orderSelectExceptionBillInfo`, {
    data: params
  });
}; //根据运单号查询问题件

export const queryProblemByBillCode = (params) => {
  return invokeAuthenticate(
    `${baseUrl}/queryProblemByBillCode`,
    {
      data: params
    },
    '1'
  );
}; // 问题件列表接口

export const getProblemOrders = (params) => {
  return invokeAuthenticate(
    `${baseUrl}/queryMiniProblemInfo`,
    {
      data: params
    },
    '1'
  );
}; //查询公众号关注状态

export const getWeChatUserInfo = (params) => {
  return invokeAuthenticate(
    `${baseUrl}/getWeChatUserInfo`,
    {
      data: params
    },
    '1'
  );
}; // 查看开关状态

export const getStatus = (params) => {
  return invokeAuthenticate(
    `${baseUrl}/getStatus`,
    {
      data: params
    },
    '1'
  );
}; // 保存用户提醒设置的开关状态

export const saveStatus = (params) => {
  return invokeAuthenticate(
    `${baseUrl}/saveStatus`,
    {
      data: params
    },
    '1'
  );
}; //设置问题件提醒开关状态

export const setProblemSwitchStatus = (params) => {
  return invokeAuthenticate(
    `${baseUrl}/setProblemSwitchStatus`,
    {
      data: params
    },
    '1'
  );
}; //查询问题件提醒开关状态

export const getProblemSwitchStatus = (params) => {
  return invokeAuthenticate(
    `${baseUrl}/getProblemSwitchStatus`,
    {
      data: params
    },
    '1'
  );
}; //统计问题件数量

export const countMiniProblemInfo = (params) => {
  return invokeAuthenticate(
    `${baseUrl}/countMiniProblemInfo`,
    {
      data: params
    },
    '1'
  );
}; // 回复

export const replyProblem = (params) => {
  return invokeAuthenticate(
    `${baseUrl}/miniAnwerProblem`,
    {
      data: params
    },
    '1'
  );
}; // 订单打印

export const printOrders = (params) => {
  return invokeAuthenticate(
    `${baseUrl}/printMiniOrders`,
    {
      data: params
    },
    params.version
  );
}; // 获取待发货订单列表;兼容我寄的查询列表

export const selectPayOrderList = (params) => {
  return invokeAuthenticate(`${baseUrl}/orderSelectPayOrderList`, {
    data: params
  });
}; // 修改订单详情

export const updateOrder = (params) => {
  return invokeAuthenticate(`${baseUrl}/updateOrder`, {
    data: params
  });
}; // 获取店铺信息

export const profileGetMiniAppShops = (params) => {
  return invokeAuthenticate(`${baseUrl}/profileGetMiniAppShops`, {
    data: params
  });
}; // 订单发货

export const sendOrders = (params) => {
  return invokeAuthenticate(`${baseUrl}/sendOrders`, {
    data: params
  });
}; // 订单删除

export const deleteOrder = (params) => {
  return invokeAuthenticate(`${baseUrl}/deleteOrder`, {
    data: params
  });
}; // 打印发货配置方法

export const getMiniAppUserDeploy = (params) => {
  return invokeAuthenticate(`${baseUrl}/profileGetMiniAppUserDeploy`, {
    data: params
  });
}; // 打印发货配置方法

export const addOrUpdateAbnormalDeploy = (params) => {
  return invokeAuthenticate(`${baseUrl}/profileAddOrUpdateAbnormalDeploy`, {
    data: params
  });
}; // 获取电子面单方法

export const getElectronicInfo = (params) => {
  return invokeAuthenticate(`${baseUrl}/profileGetElectronicInfo`, {
    data: params
  });
}; // 保存电子面单方法

export const saveorUpdatelectronicInfo = (params) => {
  return invokeAuthenticate(`${baseUrl}/profileElectronicInfoMaintain`, {
    data: params
  });
}; // 保存电子面单方法

export const saveorUpdatelectronicInfoNew = (params) => {
  return invokeAuthenticate(
    `${baseUrl}/addOrUpdateElectronic`,
    {
      data: params
    },
    '1'
  );
}; // 电子面单查网点

export const queryElectronicSiteInfo = (params) => {
  return invokeAuthenticate(
    `${baseUrl}/queryElectronicSite`,
    {
      data: params
    },
    '1'
  );
}; // 删除电子面单

export const deleteElectronicInfo = (params) => {
  return invokeAuthenticate(`${baseUrl}/deleteElectronicInfo`, {
    data: params
  });
}; // 删除电子面单

export const deleteElectronicInfoNew = (params) => {
  return invokeAuthenticate(
    `${baseUrl}/delElectronic`,
    {
      data: params
    },
    '1'
  );
}; // 运单跟踪接口

export const orderBillCodeTrack = (params) => {
  return invokeAuthenticate(
    `${baseUrl}/orderBillCodeTrack`,
    {
      data: params
    },
    '3'
  );
}; // 保存用户打印机信息

export const saveUserLastPrinter = (params) => {
  return invokeAuthenticate(`${baseUrl}/saveUserLastPrinter`, {
    data: params
  });
}; // 查询用户最后一次连接配置

export const queryUserLastPrinter = (params) => {
  return invokeAuthenticate(`${baseUrl}/queryUserLastPrinter`, {
    data: params
  });
};
=======
        success() {
            cb(filePath)
        },

        fail() {
            return new Error('ERROR_BASE64SRC_WRITE')
        }
    })
}
export const handleRegionData = data => {
    data.forEach((item, i) => {
        if (item.text == '海外') {
            data.splice(i, 1)
        }

        if (item.text == '澳门特别行政区') {
            data[i] = {
                largeArea: '港澳台',
                children: [
                    {
                        text: '澳门半岛',
                        value: 820100,
                        children: [
                            {
                                text: '澳门半岛',
                                value: 820100,
                                children: []
                            }
                        ]
                    },
                    {
                        text: '离岛',
                        value: 820200,
                        children: [
                            {
                                text: '离岛',
                                value: 820200,
                                children: []
                            }
                        ]
                    }
                ],
                text: '澳门特别行政区',
                value: 820000
            }
        }
    })
    uni.setStorageSync('region', data)
} // 加载远端 Unicode

export const loadUnicodeChr = index => {
    if (index > 10) {
        return
    }

    queryUnicodeUrl()
        .then(res => {
            uni.request({
                url: res || '',
                success: res => {
                    console.log('加载远端UnicodeChr成功:', res)
                    getApp().globalData.unicodeChrData = res.data
                },
                fail: res => {
                    setTimeout(() => {
                        loadUnicodeChr(++index)
                    }, 300)
                }
            })
        })
        .catch(err => {
            setTimeout(() => {
                loadUnicodeChr(++index)
            }, 300)
        })
} // 加载远端 Ascii

export const loadAnsicodeChr = index => {
    if (index > 10) {
        return
    }

    queryAnsicodeUrl()
        .then(res => {
            uni.request({
                url: res || '',
                success: res => {
                    console.log('加载远端AnsicodeChr成功:', res)
                    getApp().globalData.ansicodeChrData = res.data
                },
                fail: res => {
                    setTimeout(() => {
                        loadAnsicodeChr(++index)
                    }, 300)
                }
            })
        })
        .catch(err => {
            setTimeout(() => {
                loadAnsicodeChr(++index)
            }, 300)
        })
} // 获取Ansicode 文件 url

export const queryAnsicodeUrl = params => {
    return invokeAsync(`${baseUrl}/queryAnsicodeUrl`, { data: params })
} // 获取Unicode 文件 url

export const queryUnicodeUrl = params => {
    return invokeAsync(`${baseUrl}/queryUnicodeUrl`, { data: params })
} // 获取系统信息，判断是否支持蓝牙

export const loadSystemInfo = app => {
    uni.getSystemInfo({
        success: res => {
            console.log('获取系统信息成功', res)
            const system = res.system.toUpperCase()
            app.globalData.userSystem = system
            app.globalData.supportBlue = uni.canIUse('openBluetoothAdapter')
        }
    })
} // 获取各订单状态总数

export const queryOrderStatusTotal = params => {
    return invokeAuthenticate(`${baseUrl}/order_queryOrderStatusTotal`, { data: params })
} // 获取我的订单列表

export const selectBillList = params => {
    return invokeAuthenticate(`${baseUrl}/orderSelectBillList`, { data: params })
} // 获取异常订单列表

export const exceptionList = params => {
    return invokeAuthenticate(`${baseUrl}/pageReportAbnormal`, { data: params })
} // 获取异常订单订单详情

export const getProblemOrderInfo = params => {
    return invokeAuthenticate(
        `${baseUrl}/queryMiniProblemByProblemId`,
        { data: params },
        '1'
    )
} // 获取订单详情

export const selectOrderInfo = params => {
    return invokeAuthenticate(`${baseUrl}/orderSelectOrderInfo`, { data: params })
} // 问题件详情接口

export const selectExceptionBillInfo = params => {
    return invokeAuthenticate(`${baseUrl}/orderSelectExceptionBillInfo`, { data: params })
} //根据运单号查询问题件

export const queryProblemByBillCode = params => {
    return invokeAuthenticate(
        `${baseUrl}/queryProblemByBillCode`,
        { data: params },
        '1'
    )
} // 问题件列表接口

export const getProblemOrders = params => {
    return invokeAuthenticate(
        `${baseUrl}/queryMiniProblemInfo`,
        { data: params },
        '1'
    )
} //查询公众号关注状态

export const getWeChatUserInfo = params => {
    return invokeAuthenticate(
        `${baseUrl}/getWeChatUserInfo`,
        { data: params },
        '1'
    )
} // 查看开关状态

export const getStatus = params => {
    return invokeAuthenticate(
        `${baseUrl}/getStatus`,
        { data: params },
        '1'
    )
} // 保存用户提醒设置的开关状态

export const saveStatus = params => {
    return invokeAuthenticate(
        `${baseUrl}/saveStatus`,
        { data: params },
        '1'
    )
} //设置问题件提醒开关状态

export const setProblemSwitchStatus = params => {
    return invokeAuthenticate(
        `${baseUrl}/setProblemSwitchStatus`,
        { data: params },
        '1'
    )
} //查询问题件提醒开关状态

export const getProblemSwitchStatus = params => {
    return invokeAuthenticate(
        `${baseUrl}/getProblemSwitchStatus`,
        { data: params },
        '1'
    )
} //统计问题件数量

export const countMiniProblemInfo = params => {
    return invokeAuthenticate(
        `${baseUrl}/countMiniProblemInfo`,
        { data: params },
        '1'
    )
} // 回复

export const replyProblem = params => {
    return invokeAuthenticate(
        `${baseUrl}/miniAnwerProblem`,
        { data: params },
        '1'
    )
} // 订单打印

export const printOrders = params => {
    return invokeAuthenticate(
        `${baseUrl}/printMiniOrders`,
        { data: params },
        params.version
    )
} // 获取待发货订单列表;兼容我寄的查询列表

export const selectPayOrderList = params => {
    return invokeAuthenticate(`${baseUrl}/orderSelectPayOrderList`, { data: params })
} // 修改订单详情

export const updateOrder = params => {
    return invokeAuthenticate(`${baseUrl}/updateOrder`, { data: params })
} // 获取店铺信息

export const profileGetMiniAppShops = params => {
    return invokeAuthenticate(`${baseUrl}/profileGetMiniAppShops`, { data: params })
} // 订单发货

export const sendOrders = params => {
    return invokeAuthenticate(`${baseUrl}/sendOrders`, { data: params })
} // 订单删除

export const deleteOrder = params => {
    return invokeAuthenticate(`${baseUrl}/deleteOrder`, { data: params })
} // 打印发货配置方法

export const getMiniAppUserDeploy = params => {
    return invokeAuthenticate(`${baseUrl}/profileGetMiniAppUserDeploy`, { data: params })
} // 打印发货配置方法

export const addOrUpdateAbnormalDeploy = params => {
    return invokeAuthenticate(`${baseUrl}/profileAddOrUpdateAbnormalDeploy`, { data: params })
} // 获取电子面单方法

export const getElectronicInfo = params => {
    return invokeAuthenticate(`${baseUrl}/profileGetElectronicInfo`, { data: params })
} // 保存电子面单方法

export const saveorUpdatelectronicInfo = params => {
    return invokeAuthenticate(`${baseUrl}/profileElectronicInfoMaintain`, { data: params })
} // 保存电子面单方法

export const saveorUpdatelectronicInfoNew = params => {
    return invokeAuthenticate(
        `${baseUrl}/addOrUpdateElectronic`,
        { data: params },
        '1'
    )
} // 电子面单查网点

export const queryElectronicSiteInfo = params => {
    return invokeAuthenticate(
        `${baseUrl}/queryElectronicSite`,
        { data: params },
        '1'
    )
} // 删除电子面单

export const deleteElectronicInfo = params => {
    return invokeAuthenticate(`${baseUrl}/deleteElectronicInfo`, { data: params })
} // 删除电子面单

export const deleteElectronicInfoNew = params => {
    return invokeAuthenticate(
        `${baseUrl}/delElectronic`,
        { data: params },
        '1'
    )
} // 运单跟踪接口

export const orderBillCodeTrack = params => {
    return invokeAuthenticate(
        `${baseUrl}/orderBillCodeTrack`,
        { data: params },
        '3'
    )
} // 保存用户打印机信息

export const saveUserLastPrinter = params => {
    return invokeAuthenticate(`${baseUrl}/saveUserLastPrinter`, { data: params })
} // 查询用户最后一次连接配置

export const queryUserLastPrinter = params => {
    return invokeAuthenticate(`${baseUrl}/queryUserLastPrinter`, { data: params })
}
>>>>>>> 55c1e08 (fix: 寄件码修海)
/** 云打印接口
 *
 * @example
 *
 * const result = await doPrint({
 * orderIds: ["0_LocalOffline_20200608110131427_GJ20072017583249764000010035"],
 * expressNo: 00006.670,
 * expressName: 中通快递,
 * deviceId: ZC86971503379811,
 * pFlag: 1,
 * qrcodeId:'',
 *  repeat: false,
 * userNickName: GJ13122718991_5558,
 * templateId: 221,
 * printerName: ceshi
 * shareId: null })
 *
 * @param {Object} params 待打印信息
 *
 */

<<<<<<< HEAD
export const doPrint = (params) => {
  return invokeAuthenticate(
    `${baseUrl}/doPrint`,
    {
      data: params
    },
    params.version
  );
}; // 删除用户最后一次连接设备

export const deleteUserLastDevice = (params) => {
  return invokeAuthenticate(`${baseUrl}/deleteUserLastDevice`, {
    data: params
  });
}; // 重新打印

export const reprintOrder = (params) => {
  return invokeAuthenticate(`${baseUrl}/reprintOrder`, {
    data: params
  });
}; // 查询我收的订单列表

export const selectSendToMe = (params) => {
  return invokeAuthenticate(`${baseUrl}/selectSendToMe`, {
    data: params
  });
}; //------------------------------------------------用户相关 begin---------------------------------------------------------------
// 发短信

export const sendvericode = (params) => {
  return invokeAuthenticate(
    `${baseUrl}/userSendvericode`,
    {
      data: params
    },
    '3'
  );
};
=======
export const doPrint = params => {
    return invokeAuthenticate(
        `${baseUrl}/doPrint`,
        { data: params },
        params.version
    )
} // 删除用户最后一次连接设备

export const deleteUserLastDevice = params => {
    return invokeAuthenticate(`${baseUrl}/deleteUserLastDevice`, { data: params })
} // 重新打印

export const reprintOrder = params => {
    return invokeAuthenticate(`${baseUrl}/reprintOrder`, { data: params })
} // 查询我收的订单列表

export const selectSendToMe = params => {
    return invokeAuthenticate(`${baseUrl}/selectSendToMe`, { data: params })
} //------------------------------------------------用户相关 begin---------------------------------------------------------------
// 发短信

export const sendvericode = params => {
    return invokeAuthenticate(
        `${baseUrl}/userSendvericode`,
        { data: params },
        '3'
    )
}
>>>>>>> 55c1e08 (fix: 寄件码修海)
/**
 * 获取面单模版列表
 *
 * @example
 * const result = await queryMiniTemplates()
 * console.debug(result)
 * {
   result: [{
    systemDefault: false
    expressName: "中通快递"
    templateName: "76*180三联（蓝牙版）"
    expressCd: "ZTO"
    urlTemplate: "http://cloudprint.cainiao.com/template/standard/278404/3"
    templateId: 277
    urlImage: "https://fscdn.zto.com/fs1/M03/EC/DE/wKhBFl3KR12AXZyBAAJFzZQIhH8907.jpg"
   }]
 }
 *
 * @param {{}} params 空对象
 */

<<<<<<< HEAD
export const queryMiniTemplates = (params) => {
  return invokeAsync(`${baseUrl}/queryMiniTemplates`, {
    data: params
  });
}; // 获取图形验证图片

export const generateGraphicVerificationCode = (params) => {
  return invokeAuthenticate(`${baseUrl}/generateGraphicVerificationCode`, {
    data: params
  });
}; // 保存用户信息

export const saveUserMiniApp = (params) => {
  return invokePermit(
    `${baseUrl}/userSaveUserMiniApp`,
    {
      data: params
    },
    '2'
  );
}; // 根据openid获取微信用户信息

export const getOpenIdTokenInfo = (params) => {
  return invokePermit(
    `${baseUrl}/userGetOpenIdTokenInfo`,
    {
      data: params
    },
    '2'
  );
}; // 待确认订单列表查询

export const searchOrders = (params) => {
  return invokeAuthenticate(`${baseUrl}/searchOrders`, {
    data: params
  });
}; // 取消、确认订单

export const bbk_updateOrder = (params) => {
  return invokeAuthenticate(`${baseUrl}/bbk_updateOrder`, {
    data: params
  });
}; // 我买的商品

export const myGoods = (params) => {
  return invokeAuthenticate(`${baseUrl}/myBuyList`, {
    data: params
  });
}; // 我的商品-(条件)查询

export const bbkQueryProductList = (params) => {
  return invokeAuthenticate(`${baseUrl}/bbkQueryProductList`, {
    data: params
  });
}; // 我的商品-新增/编辑

export const bbkAddOrUpdateProduct = (params) => {
  return invokeAuthenticate(`${baseUrl}/bbkAddOrUpdateProduct`, {
    data: params
  });
}; // 我的商品-逻辑删除

export const bbkDeleteProduct = (params) => {
  return invokeAuthenticate(`${baseUrl}/bbkDeleteProduct`, {
    data: params
  });
};
=======
export const queryMiniTemplates = params => {
    return invokeAsync(`${baseUrl}/queryMiniTemplates`, { data: params })
} // 获取图形验证图片

export const generateGraphicVerificationCode = params => {
    return invokeAuthenticate(`${baseUrl}/generateGraphicVerificationCode`, { data: params })
} // 保存用户信息

export const saveUserMiniApp = params => {
    return invokePermit(
        `${baseUrl}/userSaveUserMiniApp`,
        { data: params },
        '2'
    )
} // 根据openid获取微信用户信息

export const getOpenIdTokenInfo = params => {
    return invokePermit(
        `${baseUrl}/userGetOpenIdTokenInfo`,
        { data: params },
        '2'
    )
} // 待确认订单列表查询

export const searchOrders = params => {
    return invokeAuthenticate(`${baseUrl}/searchOrders`, { data: params })
} // 取消、确认订单

export const bbk_updateOrder = params => {
    return invokeAuthenticate(`${baseUrl}/bbk_updateOrder`, { data: params })
} // 我买的商品

export const myGoods = params => {
    return invokeAuthenticate(`${baseUrl}/myBuyList`, { data: params })
} // 我的商品-(条件)查询

export const bbkQueryProductList = params => {
    return invokeAuthenticate(`${baseUrl}/bbkQueryProductList`, { data: params })
} // 我的商品-新增/编辑

export const bbkAddOrUpdateProduct = params => {
    return invokeAuthenticate(`${baseUrl}/bbkAddOrUpdateProduct`, { data: params })
} // 我的商品-逻辑删除

export const bbkDeleteProduct = params => {
    return invokeAuthenticate(`${baseUrl}/bbkDeleteProduct`, { data: params })
}
>>>>>>> 55c1e08 (fix: 寄件码修海)
/** 生成分享编号接口
 *
 * @example
 *
 * const res = await generateShevlesNo({})
 * const num = res.result // 编号
 * console.log(num)
 *
 * @param {Object} params 空对象
 */

<<<<<<< HEAD
export const generateShevlesNo = (params) => {
  return invokeAuthenticate(`${baseUrl}/generateShevlesNo`, {
    data: params
  });
}; // 用户创建分享记录接口

export const addShevles = (params) => {
  return invokeAuthenticate(`${baseUrl}/addShevles`, {
    data: params
  });
}; // 分享页信息查询接口

export const searchShevles = (params) => {
  return invokeAuthenticate(`${baseUrl}/searchShevles`, {
    data: params
  });
}; // 经纬度获取省市区信息

export const getGPSAddress = (params) => {
  return invokeAuthenticate(`${baseUrl}/userGetGPSAddress`, {
    data: params
  });
}; // 用户在分享页新增订单接口

export const bbk_addOrder = (params) => {
  return invokeAuthenticate(`${baseUrl}/bbk_addOrder`, {
    data: params
  });
};
// 邀请下单
export const bbkOrderList = (params) => {
  return invokeAuthenticate(`${baseUrl}/bbkOrderList`, {
    data: params
  });
};
// 邀请下单我的订单列表
export const bbkAddOrder = (params) => {
  return invokeAuthenticate(`${baseUrl}/bbkAddOrder`, {
    data: params
  });
};
// 退出帐号
export const cancelUserBind = (params) => {
  return invokeAuthenticate(`${baseUrl}/cancelUserBind`, {
    data: params
  });
}; // 批量下单到中通

export const batchOrderToZto = (params) => {
  return invokeAuthenticate(`${baseUrl}/batchOrderToZto`, {
    data: params
  });
}; // 已取消

export const batchCancelOrder = (params) => {
  return invokeAuthenticate(`${baseUrl}/batchCancelOrder`, {
    data: params
  });
}; // 扫码绑定快递员

export const addOrUpdateSalesMan = (params) => {
  return invokeAuthenticate(`${baseUrl}/addOrUpdateSalesMan`, {
    data: params
  });
}; // 获取绑定快递员

export const getSalesMan = (params) => {
  return invokeAuthenticate(`${baseUrl}/getSalesMan`, {
    data: params
  });
}; // 设备配置的保存更新方法

export const cloudPrintScan = (params) => {
  return invokeAuthenticate(`${baseUrl}/saveAndUpdateDeviceDeploy`, {
    data: params
  });
}; // 查询用户对应的设备信息

export const queryDeviceDeploy = (params) => {
  return invokeAuthenticate(`${baseUrl}/queryDeviceDeploy`, {
    data: params
  });
}; // 对接实名认证接口

export const userRealName = (params) => {
  return invokeAuthenticate(`${baseUrl}/userRealName`, {
    data: params
  });
}; // 实名认证

export const personalRealName = (params) => {
  return invokeAuthenticate(`${baseUrl}/personalRealName`, {
    data: params
  });
}; // 授权绑定用户接口

export const wechatAuthBind = (params) => {
  return invokeAuthenticate(`${baseUrl}/wechatAuthBind`, {
    data: params
  });
}; // 查询用户偏好设置

export const getUserHobby = (params) => {
  return invokeAuthenticate(
    `${baseUrl}/getCustomerPreference`,
    {
      data: params || {}
    },
    '3'
  );
}; // 设置用户偏好设置

export const setUserHobby = (params) => {
  const mode = JSON.parse(params.request).mode;
  let version = '3';

  if (mode === '0') {
    version = '4';
    params = {
      preferenceValue: JSON.parse(params.request).preferenceValue
    };
  }

  return invokeAuthenticate(
    `${baseUrl}/setCustomerPreference`,
    {
      data: params
    },
    version
  );
}; //------------------------------------------------用户相关 end---------------------------------------------------------------
// ---------------------------------------------------- 新建订单模块 start -----------------------------------------------------
// 获取物品信息列表

export const getFavoriteGood = (params) => {
  return invokeAuthenticate(
    `${baseUrl}/getFavoriteGood`,
    {
      data: params
    },
    '1'
  );
};
=======
export const generateShevlesNo = params => {
    return invokeAuthenticate(`${baseUrl}/generateShevlesNo`, { data: params })
} // 用户创建分享记录接口

export const addShevles = params => {
    return invokeAuthenticate(`${baseUrl}/addShevles`, { data: params })
} // 分享页信息查询接口

export const searchShevles = params => {
    return invokeAuthenticate(`${baseUrl}/searchShevles`, { data: params })
} // 经纬度获取省市区信息

export const getGPSAddress = params => {
    return invokeAuthenticate(`${baseUrl}/userGetGPSAddress`, { data: params })
} // 用户在分享页新增订单接口

export const bbk_addOrder = params => {
    return invokeAuthenticate(`${baseUrl}/bbk_addOrder`, { data: params })
} // 退出帐号

export const cancelUserBind = params => {
    return invokeAuthenticate(`${baseUrl}/cancelUserBind`, { data: params })
} // 批量下单到中通

export const batchOrderToZto = params => {
    return invokeAuthenticate(`${baseUrl}/batchOrderToZto`, { data: params })
} // 已取消

export const batchCancelOrder = params => {
    return invokeAuthenticate(`${baseUrl}/batchCancelOrder`, { data: params })
} // 扫码绑定快递员

export const addOrUpdateSalesMan = params => {
    return invokeAuthenticate(`${baseUrl}/addOrUpdateSalesMan`, { data: params })
} // 获取绑定快递员

export const getSalesMan = params => {
    return invokeAuthenticate(`${baseUrl}/getSalesMan`, { data: params })
} // 设备配置的保存更新方法

export const cloudPrintScan = params => {
    return invokeAuthenticate(`${baseUrl}/saveAndUpdateDeviceDeploy`, { data: params })
} // 查询用户对应的设备信息

export const queryDeviceDeploy = params => {
    return invokeAuthenticate(`${baseUrl}/queryDeviceDeploy`, { data: params })
} // 对接实名认证接口

export const userRealName = params => {
    return invokeAuthenticate(`${baseUrl}/userRealName`, { data: params })
} // 实名认证

export const personalRealName = params => {
    return invokeAuthenticate(`${baseUrl}/personalRealName`, { data: params })
} // 授权绑定用户接口

export const wechatAuthBind = params => {
    return invokeAuthenticate(`${baseUrl}/wechatAuthBind`, { data: params })
} // 查询用户偏好设置

export const getUserHobby = params => {
    return invokeAuthenticate(
        `${baseUrl}/getCustomerPreference`,
        { data: params || {} },
        '3'
    )
} // 设置用户偏好设置

export const setUserHobby = params => {
    const mode = JSON.parse(params.request).mode
    let version = '3'

    if (mode === '0') {
        version = '4'
        params = { preferenceValue: JSON.parse(params.request).preferenceValue }
    }

    return invokeAuthenticate(
        `${baseUrl}/setCustomerPreference`,
        { data: params },
        version
    )
} //------------------------------------------------用户相关 end---------------------------------------------------------------
// ---------------------------------------------------- 新建订单模块 start -----------------------------------------------------
// 获取物品信息列表

export const getFavoriteGood = params => {
    return invokeAuthenticate(
        `${baseUrl}/getFavoriteGood`,
        { data: params },
        '1'
    )
}
>>>>>>> 55c1e08 (fix: 寄件码修海)
/** 保存新增订单
 *
 * @example
 * const result = await addOrder({senderInfo: {"sendMan":"","sendMobile":"","sendProvince":"","sendCity":"","sendCounty":"","sendAddress":""}, recInfoList: [{"recMan":"Lu","recMobile":"13122718991","recProvince":"北京","recCity":"北京市","recCounty":"东城区","recAddress":"华南路1685号","goodsType":"生活用品","packageTotal":1,"buyerMessage":"","weight":1}]})
 * console.log(result) // {"result":[{"orderId":"0_LocalOffline_20200703142417326_GJ2007201339469839236891272","orderCode":"GJ2007201339469839236891272"}],"success":true,"message":"成功","status":true,"statusCode":200}
 *
 * @param {Object} params
 * 收、寄件人参数
 */

<<<<<<< HEAD
export const addOrder = (params) => {
  return invokeAuthenticate(`${baseUrl}/addOrder`, {
    data: params
  });
}; // 智能解析

export const parseAddress = (params) => {
  return invokeAuthenticate(`${baseUrl}/parseAddress`, {
    data: params
  });
}; // 获取寄件人地址簿

export const getSenderAddess = (params) => {
  return invokeAuthenticate(`${baseUrl}/getSenderAddess`, {
    data: params
  });
}; // 新增或更新寄件人地址

export const addOrUpdateSenderAddess = (params) => {
  return invokeAuthenticate(`${baseUrl}/addOrUpdateSenderAddess`, {
    data: params
  });
}; // 获取收件人地址簿

export const getReceiverAddess = (params) => {
  return invokeAuthenticate(`${baseUrl}/getReceiverAddess`, {
    data: params
  });
}; // 新增或更新收件人地址

export const addOrUpdateReceiverAddess = (params) => {
  return invokeAuthenticate(`${baseUrl}/addOrUpdateReceiverAddess`, {
    data: params
  });
}; // 删除收件人

export const deleteReceiverAddess = (params) => {
  return invokeAuthenticate(`${baseUrl}/deleteReceiverAddess`, {
    data: params
  });
}; // 获取默认寄件人

export const getDefaultSendAddress = (params) => {
  return invokeAuthenticate(`${baseUrl}/getDefaultSerderAddress`, {
    data: params
  });
}; // 寄件模块获取用户的配置信息

export const getEorderSetting = (params) => {
  return invokeAuthenticate(
    `${baseUrl}/getEorderSetting`,
    {
      data: params
    },
    '1'
  );
}; // 获取 C 端验证码

export const sendLoginOrRegisterSmsVerifyCode = (mobile, captchaCodeId, captchaCode) => {
  return new Promise((resolve, reject) => {
    uni.request({
      url: `${userCenterUrl}/auth_account_sendLoginOrRegisterSmsVerifyCode`,
      header: {
        'x-captcha-id': captchaCodeId,
        'x-captcha-code': captchaCode
      },
      data: {
        mobile: mobile
      },
      method: 'POST',
      success: function (res) {
        resolve(res.data);
      },
      fail: function (err) {
        reject(err);
      }
    });
  });
}; // 获取 C 端 图片验证码的图片

export const getCaptchaImage = () => {
  return new Promise((resolve, reject) => {
    uni.request({
      url: `${userCenterCaptchaImageUrl}/captcha/image`,
      data: {},
      method: 'POST',
      success: function (res) {
        resolve(res.data);
      },
      fail: function (err) {
        reject(err);
      }
    });
  });
}; // 获取 C 端 Token

export const loginOrRegisterBySmsVerifyCode = (mobile, captcha) => {
  return new Promise((resolve, reject) => {
    uni.request({
      url: `${userCenterUrl}/auth_account_loginOrRegisterBySmsVerifyCode`,
      data: {
        mobile: mobile,
        verifyCode: captcha,
        isAgainBind: false
      },
      method: 'POST',
      success: function (res) {
        resolve(res.data);
      },
      fail: function (err) {
        reject(err);
      }
    });
  });
}; // 同步微信地址簿

export const syncWeChatAddress = (params) => {
  return invokeAuthenticate(`${baseUrl}/syncWeChatAddress`, {
    data: params
  });
}; // 编辑订单

export const editOrder = (params) => {
  return invokeAuthenticate(`${baseUrl}/editOrder`, {
    data: params
  });
}; // 图片智能解析

export const parseAddressByImage = (params) => {
  return invokeAuthenticate(`${baseUrl}/parseAddressByImage`, {
    data: params
  });
}; // -------------------------------------------------- 新建订单模块 end ---------------------------------------------------
=======
export const addOrder = params => {
    return invokeAuthenticate(`${baseUrl}/addOrder`, { data: params })
} // 智能解析

export const parseAddress = params => {
    return invokeAuthenticate(`${baseUrl}/parseAddress`, { data: params })
} // 获取寄件人地址簿

export const getSenderAddess = params => {
    return invokeAuthenticate(`${baseUrl}/getSenderAddess`, { data: params })
} // 新增或更新寄件人地址

export const addOrUpdateSenderAddess = params => {
    return invokeAuthenticate(`${baseUrl}/addOrUpdateSenderAddess`, { data: params })
} // 获取收件人地址簿

export const getReceiverAddess = params => {
    return invokeAuthenticate(`${baseUrl}/getReceiverAddess`, { data: params })
} // 新增或更新收件人地址

export const addOrUpdateReceiverAddess = params => {
    return invokeAuthenticate(`${baseUrl}/addOrUpdateReceiverAddess`, { data: params })
} // 删除收件人

export const deleteReceiverAddess = params => {
    return invokeAuthenticate(`${baseUrl}/deleteReceiverAddess`, { data: params })
} // 获取默认寄件人

export const getDefaultSendAddress = params => {
    return invokeAuthenticate(`${baseUrl}/getDefaultSerderAddress`, { data: params })
} // 寄件模块获取用户的配置信息

export const getEorderSetting = params => {
    return invokeAuthenticate(
        `${baseUrl}/getEorderSetting`,
        { data: params },
        '1'
    )
} // 获取 C 端验证码

export const sendLoginOrRegisterSmsVerifyCode = (mobile, captchaCodeId, captchaCode) => {
    return new Promise((resolve, reject) => {
        uni.request({
            url: `${userCenterUrl}/auth_account_sendLoginOrRegisterSmsVerifyCode`,
            header: {
                'x-captcha-id': captchaCodeId,
                'x-captcha-code': captchaCode
            },
            data: { mobile: mobile },
            method: 'POST',
            success: function (res) {
                resolve(res.data)
            },
            fail: function (err) {
                reject(err)
            }
        })
    })
} // 获取 C 端 图片验证码的图片

export const getCaptchaImage = () => {
    return new Promise((resolve, reject) => {
        uni.request({
            url: `${userCenterCaptchaImageUrl}/captcha/image`,
            data: {},
            method: 'POST',
            success: function (res) {
                resolve(res.data)
            },
            fail: function (err) {
                reject(err)
            }
        })
    })
} // 获取 C 端 Token

export const loginOrRegisterBySmsVerifyCode = (mobile, captcha) => {
    return new Promise((resolve, reject) => {
        uni.request({
            url: `${userCenterUrl}/auth_account_loginOrRegisterBySmsVerifyCode`,
            data: {
                mobile: mobile,
                verifyCode: captcha,
                isAgainBind: false
            },
            method: 'POST',
            success: function (res) {
                resolve(res.data)
            },
            fail: function (err) {
                reject(err)
            }
        })
    })
} // 同步微信地址簿

export const syncWeChatAddress = params => {
    return invokeAuthenticate(`${baseUrl}/syncWeChatAddress`, { data: params })
} // 编辑订单

export const editOrder = params => {
    return invokeAuthenticate(`${baseUrl}/editOrder`, { data: params })
} // 图片智能解析

export const parseAddressByImage = params => {
    return invokeAuthenticate(`${baseUrl}/parseAddressByImage`, { data: params })
} // -------------------------------------------------- 新建订单模块 end ---------------------------------------------------
>>>>>>> 55c1e08 (fix: 寄件码修海)
// --------------------------------------------------- 登录模块 start ---------------------------------------------------
// 获取微信用户信息

export const wxGetUserInfo = () => {
<<<<<<< HEAD
  return new Promise((resolve, reject) => {
    // 获取用户授权列表
    uni.getSetting({
      success: (res) => {
        // 判断是否已经授权获取用户信息
        if (res.authSetting['scope.userInfo']) {
          // 获取用户信息
          uni.getUserInfo({
            withCredentials: false,
            lang: 'zh_CN',
            success: (res) => {
              console.log('获取用户信息成功', res);

              if (getApp().globalData.store) {
                getApp().globalData.store.dispatch('setState', {
                  userInfo: res.userInfo
                });
              }

              resolve(true);
            },
            fail: (err) => {
              console.log('获取用户信息失败，跳转到授权页面', err);
              resolve(false);
            }
          });
        } else {
          console.log('无权获取用户信息，跳转到授权页面', res);
          resolve(false);
        }
      },
      fail: (err) => {
        console.log('获取用户权限失败，跳转到授权页面', err);
        resolve(false);
      }
    });
  });
}; // 获取微信登录凭证

export const wxLogin = () => {
  return new Promise((resolve, reject) => {
    uni.login({
      success: (res) => {
        console.log('获取微信登录凭证成功', res);
        resolve(res);
      },
      fail: (err) => {
        console.log('获取微信登录凭证失败', err);
        reject(false);
      }
    });
  });
};
=======
    return new Promise((resolve, reject) => {
        // 获取用户授权列表
        uni.getSetting({
            success: res => {
                // 判断是否已经授权获取用户信息
                if (res.authSetting['scope.userInfo']) {
                    // 获取用户信息
                    uni.getUserInfo({
                        withCredentials: false,
                        lang: 'zh_CN',
                        success: res => {
                            console.log('获取用户信息成功', res)

                            if (getApp().globalData.store) {
                                getApp().globalData.store.dispatch('setState', { userInfo: res.userInfo })
                            }

                            resolve(true)
                        },
                        fail: err => {
                            console.log('获取用户信息失败，跳转到授权页面', err)
                            resolve(false)
                        }
                    })
                } else {
                    console.log('无权获取用户信息，跳转到授权页面', res)
                    resolve(false)
                }
            },
            fail: err => {
                console.log('获取用户权限失败，跳转到授权页面', err)
                resolve(false)
            }
        })
    })
} // 获取微信登录凭证

export const wxLogin = () => {
    return new Promise((resolve, reject) => {
        uni.login({
            success: res => {
                console.log('获取微信登录凭证成功', res)
                resolve(res)
            },
            fail: err => {
                console.log('获取微信登录凭证失败', err)
                reject(false)
            }
        })
    })
}
>>>>>>> 55c1e08 (fix: 寄件码修海)
/** 登录获取用户信息
 *
 * @param {Object} params {code: ''}
 */

<<<<<<< HEAD
export const miniappLogin = (params) => {
  return new Promise((resolve, reject) => {
    invokePermitNoOpenid(
      `${baseUrl}/miniappLogin`,
      {
        data: params
      },
      '',
      '3'
    )
      .then(async (res) => {
        if (res.status) {
          console.log('zcat.setUserInfo================', res.result.userId, res.result.username)
          zcat.setUserInfo({
            userId: res.result.userId, // 用户唯一标识
            userName: res.result.username, // 用户名
            map: {
              /**
               * 如果还有关于用户的其他信息可以依次以KV形式填入，例如
               * a: '1',
               * b: '2'
               * 不支持多层级形式的填入，例如
               * a: { b: '1'}
               * 多层级的数据或者值为非string类型恐无法使用metabase进行查询！
               * 此处的内容将与extra属性中的map合并，具体可以在控制台-网络-其他 查看具体的上报信息格式
               * */
            }
          })
          console.log('miniappLogin======================', zcat)
          if (!res.result.mobile) {
            console.log('用户未绑定手机号，跳转到绑定手机号页面', res);
            dto.setUserDto = {
              openid: res.result.openid,
              unionid: res.result.unionid,
              xToken: res.result.token
            };
            console.log(getApp().globalData.store)
            getApp().globalData.store.dispatch('setState', {
              sessionKey: '',
              openID: res.result.openid,
              unionID: res.result.unionid,
              bindShopSwitch: res.result.bindShopSwitch
            });

            resolve(false);
          } else {
            console.log('获取后台用户信息成功', res);
            dto.setUserDto = {
              openid: res.result.openid,
              unionid: res.result.unionid,
              xToken: res.result.token
            };
            console.log('getApp()', getApp()); // 灰度接口依赖用户信息，所以在接口成功逻辑里调用

            const resGrayMap = await grayApi({
              FuncNames: ['all'],
              userId: res.result.userId,
              userName: res.result.username
            }); //  获取灰度值

            let grayMap = {};

            if (resGrayMap.status) {
              if (resGrayMap.result && resGrayMap.result.grayMap) {
                grayMap = resGrayMap.result.grayMap;
              }
            }
            getApp().globalData.store.dispatch('setState', {
              grayMap: grayMap,
              sessionKey: '',
              openID: res.result.openid,
              unionID: res.result.unionid,
              mobile: res.result.mobile,
              userName: res.result.username,
              userId: res.result.userId,
              bindShopSwitch: res.result.bindShopSwitch,
              xToken: res.result.token
            });

            if (getApp().globalData) {
              getApp().globalData.supportPrinters = res.result.supportPrinterList;
            } // 保存手机号到缓存

            let accountList = uni.getStorageSync('accountList');

            if (!accountList) {
              accountList = [res.result.mobile];
            } else if (accountList && accountList.indexOf(res.result.mobile) === -1) {
              accountList.push(res.result.mobile);
            }

            uni.setStorageSync('accountList', accountList);
            resolve(true);
          }
        } else {
          console.log('获取后台用户信息失败', res);
          reject(false);
        }
      })
      .catch((err) => {
        console.log('获取后台用户信息出错', err);
        reject(false);
      });
  });
}; // 登录

export const login = () => {
  return new Promise((resolve, reject) => {
    // wx.showLoading({
    //   title: '加载中...',
    //   mask: true
    // })
    wxLogin()
      .then((res) => miniappLogin(res))
      .then((res) => {
        // wx.hideLoading()
        if (!res) {
          resolve(); // wx.navigateTo({
          //   url: '/pages/authorization/authorization'
          // })
        }

        resolve(res);
      });
  });
}; // 更换手机号

export const switchMobile = (params) => {
  return invokeAuthenticate(`${baseUrl}/exchangeUserPhoneNumber`, {
    data: params
  });
}; // 使用微信授权手机号更换手机号

export const wechatSwitchMobile = (params) => {
  return invokeAuthenticate(`${baseUrl}/wechatAuthChange`, {
    data: params
  });
}; // 获取用户基本信息

export const getCustomerUserInfo = () => {
  return invokeAuthenticate(`${baseUrl}/GetCustomerUserInfo`, {
    data: {}
  });
};
// 终止合作
export const terminateRelation = () => {
  return invokeAuthenticate(`${baseUrl}/terminateRelation`, {
    data: {}
  });
};
// 更新用户基本信息

export const updateCustomerUserInfo = (params) => {
  return invokeAuthenticate(`${baseUrl}/UpdateCustomerUserInfo`, {
    data: params
  });
}; // 更新店铺名称

export const updateCustomerShopInfo = (params) => {
  return invokeAuthenticate(`${baseUrl}/UpdateCustomerShopInfo`, {
    data: params
  });
}; // ---------------------------------------------------- 登录模块 end -----------------------------------------------------------
// 绑定的电子面单和协议快递员列表查询接口

export const getProtocolSatffElectronicInfo = (params) => {
  return invokeAuthenticate(`${baseUrl}/getProtocolSatffElectronicInfo`, {
    data: params
  });
}; // 绑定的电子面单和协议快递员列表查询接口

export const getProtocolSatffElectronicInfoNew = (params) => {
  return invokeAuthenticate(
    `${baseUrl}/queryElectronic`,
    {
      data: params
    },
    '1'
  );
}; // 统计共享电子面单使用次数

export const queryShareSheetNum = (params) => {
  return invokeAuthenticate(`${baseUrl}/queryShareSheetNum`, {
    data: params
  });
}; // 移除共享账号

export const deleteShareAccount = (params) => {
  return invokeAuthenticate(`${baseUrl}/deleteShareAccount`, {
    data: params
  });
}; // 修改分享人的备注

export const updateShareUseUserRemark = (params) => {
  return invokeAuthenticate(`${baseUrl}/updateShareUseUserRemark`, {
    data: params
  });
}; // 查询共享面单使用记录

export const queryShareSheetRecord = (params) => {
  return invokeAuthenticate(`${baseUrl}/queryShareSheetRecord`, {
    data: params
  });
}; // 根据分享人id或者使用人id查询共享账号

export const queryShareAccount = (params) => {
  return invokeAuthenticate(`${baseUrl}/queryShareAccount`, {
    data: params
  });
}; // 生成分享面单小程序码

export const generateSheetshareCode = (params) => {
  return invokeAuthenticate(
    `${baseUrl}/generateSheetshareCode`,
    {
      data: params
    },
    '1'
  );
}; // 绑定分享面单的关系 addShareAccount

export const addShareAccount = (params) => {
  return invokeAuthenticate(`${baseUrl}/addShareAccount`, {
    data: params
  });
}; // 根据用户ID查询对应的协议详细信息

export const GetProtocolDetailsByUser = (params) => {
  return invokeAuthenticate(`${baseUrl}/GetProtocolDetailsByUser`, {
    data: params
  });
}; // 获取掌中通运单号

export const ZZTOrderNumber = (params) => {
  return invokeAuthenticate(`${baseUrl}/ZZTOrderNumber`, {
    data: params
  });
}; // 获取掌中通运单号

export const zztOrderNumberBat = (params) => {
  return invokeAuthenticate(`${baseUrl}/zztOrderNumberBat`, {
    data: params
  },
    params.version);
}; // 拉取运单号

export const getMailNo = (params) => {
  // let request = JSON.parse(params.request);
  // console.log(request);
  return invokeAuthenticate(
    `${baseUrl}/getMailNo`,
    {
      data: params
    },
    params.version
  );
}; // 打印记录新增接口

export const AddOrderPrintRecord = (params) => {
  return invokeAuthenticate(`${baseUrl}/AddOrderPrintRecord`, {
    data: params
  });
}; // ------------------------打印机管理 start ---------------------------
// 更新设备名称

export const updateDeviceLabel = (params) => {
  return invokeAuthenticate(`${baseUrl}/updateDeviceLabel`, {
    data: params
  });
}; // 删除设备

export const deleteDeviceDeploy = (params) => {
  return invokeAuthenticate(`${baseUrl}/deleteDeviceDeploy`, {
    data: params
  });
}; // 打印机配置信息

export const getPrinterConfig = (params) => {
  return invokeAuthenticate(`${baseUrl}/getPrinterConfig`, {
    data: params
  });
}; // 查询支持的打印机

export const getByBrand = (params) => {
  return invokeAuthenticate(
    `${baseUrl}/getByBrand`,
    {
      data: params
    },
    '1'
  );
}; // 获取支持打印机的品牌

export const getAllBrands = (params) => {
  return invokeAuthenticate(
    `${baseUrl}/getAllBrands`,
    {
      data: params
    },
    '1'
  );
}; // -------------------------打印机 end --------------------------------
// ------------------------------------------------- 协议客户 start -----------------------------------------------------------
// 申请协议

export const applyProtocol = (params) => {
  return invokeAuthenticate(`${baseUrl}/applyProtocol`, {
    data: params
  });
}; // 申请协议关系实名认证 /miniRealName

export const miniRealName = (params) => {
  return invokeAuthenticate(
    `${baseUrl}/miniRealName`,
    {
      data: params
    },
    '1'
  );
}; // 根据用户 Id 和业务员 Code 查询对应的协议详细信息

export const queryProtocolInfo = (params) => {
  return invokeAuthenticate(`${baseUrl}/GetProtocolDetailsByUserAndStaff`, {
    data: params
  });
}; // 根据用户 Id 和业务员 Code 查询对应的协议详细信息

export const queryProtocolInfoList = (params) => {
  return invokeAuthenticate(`${baseUrl}/GetProtocolDetailsByUser`, {
    data: params
  });
}; // 根据业务员 Id 查询业务员信息

export const getStaffInfoByCode = (params) => {
  return invokeAuthenticate(`${baseUrl}/getSalesManBasicInfo`, {
    data: params
  });
}; // 提醒快递员审核

export const approveRemind = (params) => {
  return invokeAuthenticate(`${baseUrl}/approveRemind`, {
    data: params
  });
}; // ------------------------------------------------- 协议客户 end -----------------------------------------------------------
=======
export const miniappLogin = params => {
    return new Promise((resolve, reject) => {
        invokePermitNoOpenid(
            `${baseUrl}/miniappLogin`,
            { data: params },
            '',
            '3'
        )
            .then(async res => {
                if (res.status) {
					console.log('zcat.setUserInfo================',res.result.userId,res.result.username)
					zcat.setUserInfo({
					  userId: res.result.userId, // 用户唯一标识
					  userName: res.result.username, // 用户名
					  map: {
					    /**
					     * 如果还有关于用户的其他信息可以依次以KV形式填入，例如
					     * a: '1',
					     * b: '2'
					     * 不支持多层级形式的填入，例如
					     * a: { b: '1'}
					     * 多层级的数据或者值为非string类型恐无法使用metabase进行查询！
					     * 此处的内容将与extra属性中的map合并，具体可以在控制台-网络-其他 查看具体的上报信息格式
					     * */
					  }
					})
					console.log('miniappLogin======================', zcat)
                    if (!res.result.mobile) {
                        console.log('用户未绑定手机号，跳转到绑定手机号页面', res)
                        dto.setUserDto = {
                            openid: res.result.openid,
                            unionid: res.result.unionid,
                            xToken: res.result.token
                        }
						console.log(getApp().globalData.store)
                            getApp().globalData.store.dispatch('setState', {
                                sessionKey: '',
                                openID: res.result.openid,
                                unionID: res.result.unionid,
                                bindShopSwitch: res.result.bindShopSwitch
                            })

                        resolve(false)
                    } else {
                        console.log('获取后台用户信息成功', res)
                        dto.setUserDto = {
                            openid: res.result.openid,
                            unionid: res.result.unionid,
                            xToken: res.result.token
                        }
                        console.log('getApp()', getApp()) // 灰度接口依赖用户信息，所以在接口成功逻辑里调用

                        const resGrayMap = await grayApi({
                            FuncNames: ['all'],
                            userId: res.result.userId,
                            userName: res.result.username
                        }) //  获取灰度值

                        let grayMap = {}

                        if (resGrayMap.status) {
                            if (resGrayMap.result && resGrayMap.result.grayMap) {
                                grayMap = resGrayMap.result.grayMap
                            }
                        }
                            getApp().globalData.store.dispatch('setState', {
                                grayMap: grayMap,
                                sessionKey: '',
                                openID: res.result.openid,
                                unionID: res.result.unionid,
                                mobile: res.result.mobile,
                                userName: res.result.username,
                                userId: res.result.userId,
                                bindShopSwitch: res.result.bindShopSwitch,
                                xToken: res.result.token
                            })

                        if (getApp().globalData) {
                            getApp().globalData.supportPrinters = res.result.supportPrinterList
                        } // 保存手机号到缓存

                        let accountList = uni.getStorageSync('accountList')

                        if (!accountList) {
                            accountList = [res.result.mobile]
                        } else if (accountList && accountList.indexOf(res.result.mobile) === -1) {
                            accountList.push(res.result.mobile)
                        }

                        uni.setStorageSync('accountList', accountList)
                        resolve(true)
                    }
                } else {
                    console.log('获取后台用户信息失败', res)
                    reject(false)
                }
            })
            .catch(err => {
                console.log('获取后台用户信息出错', err)
                reject(false)
            })
    })
} // 登录

export const login = () => {
    return new Promise((resolve, reject) => {
        // wx.showLoading({
        //   title: '加载中...',
        //   mask: true
        // })
        wxLogin()
            .then(res => miniappLogin(res))
            .then(res => {
                // wx.hideLoading()
                if (!res) {
                    resolve() // wx.navigateTo({
                    //   url: '/pages/authorization/authorization'
                    // })
                }

                resolve(res)
            })
    })
} // 更换手机号

export const switchMobile = params => {
    return invokeAuthenticate(`${baseUrl}/exchangeUserPhoneNumber`, { data: params })
} // 使用微信授权手机号更换手机号

export const wechatSwitchMobile = params => {
    return invokeAuthenticate(`${baseUrl}/wechatAuthChange`, { data: params })
} // 获取用户基本信息

export const getCustomerUserInfo = () => {
    return invokeAuthenticate(`${baseUrl}/GetCustomerUserInfo`, { data: {} })
} // 更新用户基本信息

export const updateCustomerUserInfo = params => {
    return invokeAuthenticate(`${baseUrl}/UpdateCustomerUserInfo`, { data: params })
} // 更新店铺名称

export const updateCustomerShopInfo = params => {
    return invokeAuthenticate(`${baseUrl}/UpdateCustomerShopInfo`, { data: params })
} // ---------------------------------------------------- 登录模块 end -----------------------------------------------------------
// 绑定的电子面单和协议快递员列表查询接口

export const getProtocolSatffElectronicInfo = params => {
    return invokeAuthenticate(`${baseUrl}/getProtocolSatffElectronicInfo`, { data: params })
} // 绑定的电子面单和协议快递员列表查询接口

export const getProtocolSatffElectronicInfoNew = params => {
    return invokeAuthenticate(
        `${baseUrl}/queryElectronic`,
        { data: params },
        '1'
    )
} // 统计共享电子面单使用次数

export const queryShareSheetNum = params => {
    return invokeAuthenticate(`${baseUrl}/queryShareSheetNum`, { data: params })
} // 移除共享账号

export const deleteShareAccount = params => {
    return invokeAuthenticate(`${baseUrl}/deleteShareAccount`, { data: params })
} // 修改分享人的备注

export const updateShareUseUserRemark = params => {
    return invokeAuthenticate(`${baseUrl}/updateShareUseUserRemark`, { data: params })
} // 查询共享面单使用记录

export const queryShareSheetRecord = params => {
    return invokeAuthenticate(`${baseUrl}/queryShareSheetRecord`, { data: params })
} // 根据分享人id或者使用人id查询共享账号

export const queryShareAccount = params => {
    return invokeAuthenticate(`${baseUrl}/queryShareAccount`, { data: params })
} // 生成分享面单小程序码

export const generateSheetshareCode = params => {
    return invokeAuthenticate(
        `${baseUrl}/generateSheetshareCode`,
        { data: params },
        '1'
    )
} // 绑定分享面单的关系 addShareAccount

export const addShareAccount = params => {
    return invokeAuthenticate(`${baseUrl}/addShareAccount`, { data: params })
} // 根据用户ID查询对应的协议详细信息

export const GetProtocolDetailsByUser = params => {
    return invokeAuthenticate(`${baseUrl}/GetProtocolDetailsByUser`, { data: params })
} // 获取掌中通运单号

export const ZZTOrderNumber = params => {
    return invokeAuthenticate(`${baseUrl}/ZZTOrderNumber`, { data: params })
} // 获取掌中通运单号

export const zztOrderNumberBat = params => {
    return invokeAuthenticate(`${baseUrl}/zztOrderNumberBat`, { data: params },
	params.version)
} // 拉取运单号

export const getMailNo = params => {
    // let request = JSON.parse(params.request);
    // console.log(request);
    return invokeAuthenticate(
        `${baseUrl}/getMailNo`,
        { data: params },
        params.version
    )
} // 打印记录新增接口

export const AddOrderPrintRecord = params => {
    return invokeAuthenticate(`${baseUrl}/AddOrderPrintRecord`, { data: params })
} // ------------------------打印机管理 start ---------------------------
// 更新设备名称

export const updateDeviceLabel = params => {
    return invokeAuthenticate(`${baseUrl}/updateDeviceLabel`, { data: params })
} // 删除设备

export const deleteDeviceDeploy = params => {
    return invokeAuthenticate(`${baseUrl}/deleteDeviceDeploy`, { data: params })
} // 打印机配置信息

export const getPrinterConfig = params => {
    return invokeAuthenticate(`${baseUrl}/getPrinterConfig`, { data: params })
} // 查询支持的打印机

export const getByBrand = params => {
    return invokeAuthenticate(
        `${baseUrl}/getByBrand`,
        { data: params },
        '1'
    )
} // 获取支持打印机的品牌

export const getAllBrands = params => {
    return invokeAuthenticate(
        `${baseUrl}/getAllBrands`,
        { data: params },
        '1'
    )
} // -------------------------打印机 end --------------------------------
// ------------------------------------------------- 协议客户 start -----------------------------------------------------------
// 申请协议

export const applyProtocol = params => {
    return invokeAuthenticate(`${baseUrl}/applyProtocol`, { data: params })
} // 申请协议关系实名认证 /miniRealName

export const miniRealName = params => {
    return invokeAuthenticate(
        `${baseUrl}/miniRealName`,
        { data: params },
        '1'
    )
} // 根据用户 Id 和业务员 Code 查询对应的协议详细信息

export const queryProtocolInfo = params => {
    return invokeAuthenticate(`${baseUrl}/GetProtocolDetailsByUserAndStaff`, { data: params })
} // 根据用户 Id 和业务员 Code 查询对应的协议详细信息

export const queryProtocolInfoList = params => {
    return invokeAuthenticate(`${baseUrl}/GetProtocolDetailsByUser`, { data: params })
} // 根据业务员 Id 查询业务员信息

export const getStaffInfoByCode = params => {
    return invokeAuthenticate(`${baseUrl}/getSalesManBasicInfo`, { data: params })
} // 提醒快递员审核

export const approveRemind = params => {
    return invokeAuthenticate(`${baseUrl}/approveRemind`, { data: params })
} // ------------------------------------------------- 协议客户 end -----------------------------------------------------------
>>>>>>> 55c1e08 (fix: 寄件码修海)
// ------------------------------------------------- 一键退回 begin  -----------------------------------------------------------

/** 订单号校验
 *
 * @param {*} params
 格式如下：
 {
   billCode:string // 订单号
 }
 */

<<<<<<< HEAD
export const checkBillCode = (params) => {
  // 该接口又多加了一层
  const realParam = {
    interceptorsRecordDto: JSON.stringify(params)
  };
  return invokeAuthenticate(
    `${baseUrl}/checkBillCode`,
    {
      data: realParam
    },
    '1'
  );
};
=======
export const checkBillCode = params => {
    // 该接口又多加了一层
    const realParam = { interceptorsRecordDto: JSON.stringify(params) }
    return invokeAuthenticate(
        `${baseUrl}/checkBillCode`,
        { data: realParam },
        '1'
    )
}
>>>>>>> 55c1e08 (fix: 寄件码修海)
/** 发起拦截件
 *
 * @param {*} params
 格式如下：
 {
   billCode:string, // 订单号
   interceptorsType: int, // 退回类型:1.返回收件网点 2.返回寄件人地址
   remark: string // 备注
 }
 */

<<<<<<< HEAD
export const addInterceptors = (params) => {
  // 该接口又多加了一层
  const realParam = {
    interceptorsRecordDto: JSON.stringify(params)
  };
  return invokeAuthenticate(
    `${baseUrl}/addInterceptors`,
    {
      data: realParam
    },
    '1'
  );
};
=======
export const addInterceptors = params => {
    // 该接口又多加了一层
    const realParam = { interceptorsRecordDto: JSON.stringify(params) }
    return invokeAuthenticate(
        `${baseUrl}/addInterceptors`,
        { data: realParam },
        '1'
    )
}
>>>>>>> 55c1e08 (fix: 寄件码修海)
/** 取消拦截
 *
 * @param {*} params
 格式如下：
 {
   billCode:string, // 订单号
 }
 */

<<<<<<< HEAD
export const cancelInterceptors = (params) => {
  // 该接口又多加了一层
  const realParam = {
    interceptorsRecordDto: JSON.stringify(params)
  };
  return invokeAuthenticate(
    `${baseUrl}/cancelInterceptors`,
    {
      data: realParam
    },
    '1'
  );
};
=======
export const cancelInterceptors = params => {
    // 该接口又多加了一层
    const realParam = { interceptorsRecordDto: JSON.stringify(params) }
    return invokeAuthenticate(
        `${baseUrl}/cancelInterceptors`,
        { data: realParam },
        '1'
    )
}
>>>>>>> 55c1e08 (fix: 寄件码修海)
/** 查询拦截件记录
 *
 * @param {*} params
 格式如下：
 {
   startTime: string, // * 开始时间（格式：2020-06-15 00:00:00）
   endTime: string, // * 结束时间（格式：2020-06-15 23:59:59）
   pageNum: int, // * 页码
   pageSize: int, // * 每页大小
   billCode: string // 运单号
 }
 */

<<<<<<< HEAD
export const queryInterceptors = (params) => {
  // 该接口又多加了一层
  const realParam = {
    interceptorsRecordDto: JSON.stringify(params)
  };
  return invokeAuthenticate(
    `${baseUrl}/queryInterceptors`,
    {
      data: realParam
    },
    '1'
  );
}; // ------------------------------------------------- 一键退回 end  -----------------------------------------------------------
// ------------------------------------------------- 绑定店铺 start -----------------------------------------------------------
// 提交卷皮店铺的key

export const setJuanPiKey = (params) => {
  return invokeAuthenticate(`${baseUrl}/juanPiAuthorization`, {
    data: params
  });
}; // ------------------------------------------------- 绑定店铺 end -----------------------------------------------------------
=======
export const queryInterceptors = params => {
    // 该接口又多加了一层
    const realParam = { interceptorsRecordDto: JSON.stringify(params) }
    return invokeAuthenticate(
        `${baseUrl}/queryInterceptors`,
        { data: realParam },
        '1'
    )
} // ------------------------------------------------- 一键退回 end  -----------------------------------------------------------
// ------------------------------------------------- 绑定店铺 start -----------------------------------------------------------
// 提交卷皮店铺的key

export const setJuanPiKey = params => {
    return invokeAuthenticate(`${baseUrl}/juanPiAuthorization`, { data: params })
} // ------------------------------------------------- 绑定店铺 end -----------------------------------------------------------
>>>>>>> 55c1e08 (fix: 寄件码修海)
// ------------------------------------------------- 数据埋点 start -----------------------------------------------------------
// 数据埋点

/**
 * eventId数据说明  例如：45001  45分支版本4.5.~  001第1个埋点
 * 45001 面单模板入口访问次数
 * 45002 选择一联单模板的次数
 * 45003 寄件码页面访问次数
 * 45004 查件码页面访问次数
 * 45005 快递查询页面访问次数
 * 45006 快递查询页面点击查询按钮正常查询的次数
 * 45007 共享电子面单使用记录页面的访问次数
 * 45008 共享电子面单管理页面的访问次数
 * */

<<<<<<< HEAD
export const setBuriedPoint = (params) => {
  return new Promise((resolve, reject) => {
    wxLogin()
      .then((res) => {
        params['buriedId'] = '1';
        params['mainId'] = res.code;

        if (getApp().globalData.store.getters.userId) {
          params['userId'] = getApp().globalData.store.getters.userId.toString();
        }

        params['channelId'] = getChannelId();
        let data = {
          request: JSON.stringify(params)
        }; // console.log("======>", data)

        invokePermitNoOpenid(`${buriedPointUrl}/setBuriedPoint`, {
          data: data
        });
        resolve();
      })
      .catch((err) => {
        reject();
      });
  });
}; // 获取订单详情

export const selectOrderInfos = (params) => {
  return invokeAuthenticate(`${baseUrl}/selectOrderInfos`, {
    data: params
  });
}; // 获取埋点渠道

const getChannelId = () => {
  // 场景值
  let scene = getApp().globalData.scene;
  let isScan = getApp().globalData.isScan; // console.log("======>", scene)
  // 搜索栏

  let regSearch = new RegExp(/^(1005|1027|1042|1053|1054|1068)$/, 'g'); // 发现栏

  let regFound = new RegExp(/^(1001|1006|1023|1026|1090|1103)$/, 'g'); // 分享

  let regShare = new RegExp(/^(1007|1008|1022|1024|1036|1044|1045|1046|1073|1081|1084|1089|1096|1104)$/, 'g'); // 公众号

  let regWPA = new RegExp(/^(1020|1035|1043|1074|1082|1102)$/, 'g'); // 公众号文章

  let regWPAA = new RegExp(/^(1058|1067|1091)$/, 'g'); // 二维码

  let regQR = new RegExp(/^(1011|1012|1013|1072)$/, 'g'); // 小程序码

  let regWSPC = new RegExp(/^(1047|1048|1049)$/, 'g'); // 小程序

  let regWSP = new RegExp(/^(1037|1038)$/, 'g');

  if (regSearch.exec(scene)) {
    return '010';
  }

  if (regFound.exec(scene)) {
    return '020';
  }

  if (regShare.exec(scene)) {
    return '030';
  }

  if (regWPA.exec(scene)) {
    return '040';
  }

  if (regWPAA.exec(scene)) {
    return '050';
  }

  if (regQR.exec(scene)) {
    if (isScan) {
      return '070';
    }

    return '080';
  }

  if (regWSPC.exec(scene)) {
    return '080';
  }

  if (regWSP.exec(scene)) {
    return '090';
  } // 未归类

  return '999';
}; // ------------------------------------------------- 数据埋点 end -----------------------------------------------------------
// 2.17.0版本

function invokeNoAuth(url, params, version) {
  params.method = 'POST';
  params.header = {
    'content-type': CONTENT_TYPE
  };

  if (!version) {
    params.header['X-Ca-Version'] = '2';
  } else {
    params.header['X-Ca-Version'] = version;
  }

  return invokeAsync(url, params);
=======
export const setBuriedPoint = params => {
    return new Promise((resolve, reject) => {
        wxLogin()
            .then(res => {
                params['buriedId'] = '1'
                params['mainId'] = res.code

                if (getApp().globalData.store.getters.userId) {
                    params['userId'] = getApp().globalData.store.getters.userId.toString()
                }

                params['channelId'] = getChannelId()
                let data = { request: JSON.stringify(params) } // console.log("======>", data)

                invokePermitNoOpenid(`${buriedPointUrl}/setBuriedPoint`, { data: data })
                resolve()
            })
            .catch(err => {
                reject()
            })
    })
} // 获取订单详情

export const selectOrderInfos = params => {
    return invokeAuthenticate(`${baseUrl}/selectOrderInfos`, { data: params })
} // 获取埋点渠道

const getChannelId = () => {
    // 场景值
    let scene = getApp().globalData.scene
    let isScan = getApp().globalData.isScan // console.log("======>", scene)
    // 搜索栏

    let regSearch = new RegExp(/^(1005|1027|1042|1053|1054|1068)$/, 'g') // 发现栏

    let regFound = new RegExp(/^(1001|1006|1023|1026|1090|1103)$/, 'g') // 分享

    let regShare = new RegExp(/^(1007|1008|1022|1024|1036|1044|1045|1046|1073|1081|1084|1089|1096|1104)$/, 'g') // 公众号

    let regWPA = new RegExp(/^(1020|1035|1043|1074|1082|1102)$/, 'g') // 公众号文章

    let regWPAA = new RegExp(/^(1058|1067|1091)$/, 'g') // 二维码

    let regQR = new RegExp(/^(1011|1012|1013|1072)$/, 'g') // 小程序码

    let regWSPC = new RegExp(/^(1047|1048|1049)$/, 'g') // 小程序

    let regWSP = new RegExp(/^(1037|1038)$/, 'g')

    if (regSearch.exec(scene)) {
        return '010'
    }

    if (regFound.exec(scene)) {
        return '020'
    }

    if (regShare.exec(scene)) {
        return '030'
    }

    if (regWPA.exec(scene)) {
        return '040'
    }

    if (regWPAA.exec(scene)) {
        return '050'
    }

    if (regQR.exec(scene)) {
        if (isScan) {
            return '070'
        }

        return '080'
    }

    if (regWSPC.exec(scene)) {
        return '080'
    }

    if (regWSP.exec(scene)) {
        return '090'
    } // 未归类

    return '999'
} // ------------------------------------------------- 数据埋点 end -----------------------------------------------------------
// 2.17.0版本

function invokeNoAuth(url, params, version) {
    params.method = 'POST'
    params.header = { 'content-type': CONTENT_TYPE }

    if (!version) {
        params.header['X-Ca-Version'] = '2'
    } else {
        params.header['X-Ca-Version'] = version
    }

    return invokeAsync(url, params)
>>>>>>> 55c1e08 (fix: 寄件码修海)
}
/**
 * 添加头条店铺
 * @param params
 * @returns {*|Promise<unknown>|Promise|null}
 */

<<<<<<< HEAD
export const miniPlatformAuthor = (params) => {
  return invokeAuthenticate(`${baseUrl}/miniPlatformAuthor`, {
    data: params
  });
};
=======
export const miniPlatformAuthor = params => {
    return invokeAuthenticate(`${baseUrl}/miniPlatformAuthor`, { data: params })
}
>>>>>>> 55c1e08 (fix: 寄件码修海)
/**
 * 获取公告信息
 * @param params
 * @returns {*|Promise<unknown>|Promise|null}
 */

<<<<<<< HEAD
export const queryNotice = (params) => {
  return invokeAuthenticate(
    `${baseUrl}/queryNoticeWithoutRead`,
    {
      data: params
    },
    '1'
  );
};
=======
export const queryNotice = params => {
    return invokeAuthenticate(
        `${baseUrl}/queryNoticeWithoutRead`,
        { data: params },
        '1'
    )
}
>>>>>>> 55c1e08 (fix: 寄件码修海)
/**
 * 关闭公告（把公告标记已读）
 * @param params
 * @returns {*|Promise<unknown>|Promise|null}
 */

<<<<<<< HEAD
export const recordNotice = (params) => {
  return invokeAuthenticate(
    `${baseUrl}/recordNotice`,
    {
      data: params
    },
    '1'
  );
};
=======
export const recordNotice = params => {
    return invokeAuthenticate(
        `${baseUrl}/recordNotice`,
        { data: params },
        '1'
    )
}
>>>>>>> 55c1e08 (fix: 寄件码修海)
/**
 * 用户身份信息保存
 * @param params
 * @returns {*|Promise<unknown>|Promise|null}
 */

<<<<<<< HEAD
export const saveUserTags = (params) => {
  return invokeAuthenticate(
    `${baseUrl}/saveUserTags`,
    {
      data: params
    },
    '1'
  );
};
=======
export const saveUserTags = params => {
    return invokeAuthenticate(
        `${baseUrl}/saveUserTags`,
        { data: params },
        '1'
    )
}
>>>>>>> 55c1e08 (fix: 寄件码修海)
/**
 * 根据用户信息获取寄件码
 * @param params
 * @returns {*|Promise<unknown>|Promise|null}
 */

<<<<<<< HEAD
export const getSendingCodeByUser = (params) => {
  return invokeAuthenticate(
    `${baseUrl}/getSendingCodeByUser`,
    {
      data: params
    },
    '1'
  );
};
=======
export const getSendingCodeByUser = params => {
    return invokeAuthenticate(
        `${baseUrl}/getSendingCodeByUser`,
        { data: params },
        '1'
    )
}
>>>>>>> 55c1e08 (fix: 寄件码修海)
/**
 * 如果没有寄件信息，需要调用该方法生成一个
 * @param params
 * @returns {*|Promise<unknown>|Promise|null}
 */

<<<<<<< HEAD
export const generateSendingCode = (params) => {
  return invokeAuthenticate(
    `${baseUrl}/generateSendingCode`,
    {
      data: params
    },
    '1'
  );
};
=======
export const generateSendingCode = params => {
    return invokeAuthenticate(
        `${baseUrl}/generateSendingCode`,
        { data: params },
        '1'
    )
}
>>>>>>> 55c1e08 (fix: 寄件码修海)
/**
 * 根据寄件码id查询寄件详细寄件信息
 * @param params
 * @returns {*|Promise<unknown>|Promise|null}
 */

<<<<<<< HEAD
export const getSendingCodeInfo = (params) => {
  return invokeAuthenticate(
    `${baseUrl}/getSendingCodeInfo`,
    {
      data: params
    },
    '1'
  );
};
=======
export const getSendingCodeInfo = params => {
    return invokeAuthenticate(
        `${baseUrl}/getSendingCodeInfo`,
        { data: params },
        '1'
    )
}
>>>>>>> 55c1e08 (fix: 寄件码修海)
/**
 * 寄件码寄件下单
 * @param params
 */

<<<<<<< HEAD
export const addSendingCodeOrder = (params) => {
  return invokeAuthenticate(
    `${baseUrl}/addSendingCodeOrder`,
    {
      data: params
    },
    '1'
  );
};
export const queryBanners = (params) => {
  return invokeNoAuth(
    `${baseUrl}/queryBanners`,
    {
      data: params
    },
    '2'
  );
}; // 查收寄模块 订单查询

export const pageOrdersWithMobile = (params) => {
  return invokeAuthenticate(
    `${baseUrl}/pageOrdersWithMobile`,
    {
      data: params
    },
    '1'
  );
}; // ------------------------------------------------- 代理管理 start -----------------------------------------------------------
// 查询我的代理列表

export const getMyAgentList = (params) => {
  return invokeAuthenticate(
    `${baseUrl}/miniQueryAgentInfo`,
    {
      data: params
    },
    '1'
  );
}; // 查询供货商列表

export const querySupplierInfo = (params) => {
  return invokeAuthenticate(
    `${baseUrl}/miniQuerySupplierInfo`,
    {
      data: params
    },
    '1'
  );
}; // 终止合作  供货商id不传

export const updateSupplierAgentRelationship = (params) => {
  return invokeAuthenticate(
    `${baseUrl}/miniUpdateSupplierAgentRelationship`,
    {
      data: params
    },
    '1'
  );
}; // 新增代理关系接口

export const addSupplierAgentRelationship = (params) => {
  return invokeAuthenticate(
    `${baseUrl}/supplierAgentRelationship/addSupplierAgentRelationship`,
    {
      data: params
    },
    '1'
  );
}; // 提交代理订单

export const sumbitProxyOrder = (params) => {
  return invokeAuthenticate(
    `${baseUrl}/submitOrder`,
    {
      data: params
    },
    '1'
  );
}; // 撤回代理订单

export const cancelProxyOrder = (params) => {
  return invokeAuthenticate(
    `${baseUrl}/cancelOrder`,
    {
      data: params
    },
    '1'
  );
}; // 小程序扫码查询是否已存在代理关系

export const miniVerifyAgentIsExist = (params) => {
  return invokeAuthenticate(
    `${baseUrl}/miniVerifyAgentIsExist`,
    {
      data: params
    },
    '1'
  );
}; // 修改代理申请信息

export const miniUpdateAgentInfo = (params) => {
  return invokeAuthenticate(
    `${baseUrl}/miniUpdateAgentInfo`,
    {
      data: params
    },
    '1'
  );
}; // ------------------------------------------------- 代理管理 end-----------------------------------------------------------
// --------------------------------------------------- 拦截件模块 start ---------------------------------------------------
// 查询修改收件人信息的记录列表

export const queryUpdateAddressRecord = (params) => {
  return invokeAuthenticate(
    `${baseUrl}/queryUpdateAddressRecord`,
    {
      data: params
    },
    '1'
  );
}; // --------------------------------------------------- 拦截件模块 end ---------------------------------------------------
// ------------------------------------------------- 对账单 start -----------------------------------------------------------
//查询协议账单

export const pageProtocolStatment = (params) => {
  return invokeAuthenticate(
    `${baseUrl}/pageProtocolStatment`,
    {
      data: params
    },
    '1'
  );
}; //协议账单导出

export const exportStatment = (params) => {
  return invokeAuthenticate(
    `${baseUrl}/exportStatment`,
    {
      data: params
    },
    '1'
  );
}; //协议账单导出前端轮询接口

export const pollingExportStatus = (params) => {
  return invokeAuthenticate(
    `${baseUrl}/pollingExportStatus`,
    {
      data: params
    },
    '1'
  );
}; //查询业务员报价信息接口

export const getPriceSetting = (params) => {
  return invokeAuthenticate(
    `${baseUrl}/getPriceSetting`,
    {
      data: params
    },
    '1'
  );
}; //提醒业务员设置报价接口

export const setPriceRemind = (params) => {
  return invokeAuthenticate(
    `${baseUrl}/setPriceRemind`,
    {
      data: params
    },
    '1'
  );
}; // ------------------------------------------------- 对账单 end -----------------------------------------------------------
// --------------------------------------------------- 广告中心 start ---------------------------------------------------
// 广告批量获取接口

export const queryListAdInfo = (param) => {
  var pargams = {};
  pargams.method = 'POST';
  pargams.header = {
    'content-type': 'application/json',
    'x-zop-ns': 'ad-putting'
  };
  pargams.data = param;
  return invokeAsync(`${adBaseUrl}/listAdInfo`, pargams);
}; // 行为事件上报接口

export const reportAdEvent = (param) => {
  var pargams = {};
  pargams.method = 'POST';
  pargams.header = {
    'content-type': 'application/json',
    'x-zop-ns': 'ad-putting'
  };
  pargams.data = param;
  return invokeAsync(`${adBaseUrl}/reportEvent`, pargams);
}; // 灰度接口

export const grayApi = (param) => {
  var pargams = {};
  pargams.method = 'POST';
  pargams.header = {
    'x-zop-ns': 'ad-putting'
  };
  pargams.data = param;
  return invokeAsync(`${baseUrl}/kdgjxcx/decision`, pargams);
}; // --------------------------------------------------- 广告中心 end ---------------------------------------------------
// 获取面单列表

export const getSheetListApi = (params) => {
  // return invokeAuthenticate(`http://yapi.dev.ztosys.com/mock/2334/getSheetInfo`, {
  return invokeAuthenticate(
    `${baseUrl}/getSheetInfo`,
    {
      data: params
    },
    '1'
  );
}; // 小程序充值计价

export const getPayPriceApi = (params) => {
  // return invokeAuthenticate(`http://yapi.dev.ztosys.com/mock/2334/getPayPrice`, {
  return invokeAuthenticate(
    `${baseUrl}/getPayPrice`,
    {
      data: params
    },
    '1'
  );
}; // 小程序唤起支付

export const createMiniOrderApi = (params) => {
  // return invokeAuthenticate(`http://yapi.dev.ztosys.com/mock/2334/createMiniOrder`, {
  return invokeAuthenticate(
    `${baseUrl}/createMiniOrder`,
    {
      data: params
    },
    '1'
  );
}; // 小程序唤起支付

export const toPayApi = (params) => {
  // return invokeAuthenticate(`http://yapi.dev.ztosys.com/mock/2334/toPay`, {
  return invokeAuthenticate(
    `${baseUrl}/toPay`,
    {
      data: params
    },
    '1'
  );
}; // 小程序充值记录

export const chargeHistoryApi = (params) => {
  // return invokeAuthenticate(`http://yapi.dev.ztosys.com/mock/2334/list`, {
  return invokeAuthenticate(
    `${baseUrl}/list`,
    {
      data: params
    },
    '1'
  );
}; // 小程序取消订单

export const cancelOrderApi = (params) => {
  // return invokeAuthenticate(`http://yapi.dev.ztosys.com/mock/2334/cancelMiniOrder`, {
  return invokeAuthenticate(
    `${baseUrl}/cancelMiniOrder`,
    {
      data: params
    },
    '1'
  );
};
// 查收寄模块 订单查询

export const getBills = (params) => {
  return invokeAuthenticate(
    `${baseUrl}/getBills`,
    {
      data: params
    },
    '1'
  );
};
// 小程序运单轨迹查询

export const getTraceInfo = (params) => {
  // return invokeAuthenticate(`https://zsmp.dev.ztosys.com/fat/mock/kdgjxcx/getTraceInfo`,
  return invokeAuthenticate(
    `${baseUrl}/getTraceInfo`,
    {
      data: params
    },
    '1'
  );
};
// 小程序打印时电子面单查询

export const getUserElectrialInfoMini = (params) => {
  return invokeAuthenticate(
    `${baseUrl}/getUserElectrialInfoMini`,
    {
      data: params
    },
    '1'
  );
};

// 小程序提交给快递员
export const zztOrderNumberBatWithIncrements = (params) => {
  return invokeAuthenticate(
    `${baseUrl}/zztOrderNumberBatWithIncrements`,
    {
      data: params
    },
    '1'
  );
};
// 小程序新增订单接口
export const addOrderMiniNew = (params) => {
  return invokeAuthenticate(
    `${baseUrl}/addOrderMiniNew`,
    {
      data: params
    },
    '1'
  );
};
// 获取小程序打印模版自定义配置
export const getMiniTemplateFields = (params) => {
  return invokeAuthenticate(
    `${baseUrl}/getMiniTemplateFields`,
    {
      data: params
    },
    '1'
  );
};
// 小程序获取模板列表
export const queryMiniTemplatesNew = (params) => {
  return invokeAuthenticate(
    `${baseUrl}/queryMiniTemplatesNew`,
    {
      data: params
    },
    '1'
  );
};
// 保存模板
export const savaOrUpdateMiniTemplateFields = (params) => {
  return invokeAuthenticate(
    `${baseUrl}/savaOrUpdateMiniTemplateFields`,
    {
      data: params
    },
    '1'
  );
};
// 小程序取号接口
export const getBillCodeAhead = (params) => {
  return invokeAuthenticate(
    `${baseUrl}/getBillCodeAhead`,
    {
      data: params
    },
    '1'
  );
};
// 小程序电子面单
export const queryElectronicMini = (params) => {
  return invokeAuthenticate(
    `${baseUrl}/queryElectronicMini`,
    {
      data: params
    },
    '1'
  );
};
// 小程序原单重打接口
export const rePrintMiniAppOrder = (params) => {
  return invokeAuthenticate(
    `${baseUrl}/rePrintMiniAppOrder`,
    {
      data: params
    },
    '1'
  );
};
// 订单详情V2
export const selectOrderInfoV2 = (params) => {
  return invokeAuthenticate(
    `${baseUrl}/selectOrderInfoV2`,
    {
      data: params
    },
    '1'
  );
};
// 小程序打印效验
export const checkPrintOrderMini = (params) => {
  return invokeAuthenticate(
    `${baseUrl}/checkPrintOrderMini`,
    {
      data: params
    },
    '1'
  );
};
// 小程序订单编辑
export const editMiniOrder = (params) => {
  return invokeAuthenticate(
    `${baseUrl}/editMiniOrder`,
    {
      data: params
    },
    '1'
  );
};
// 小程序订单列表
export const selectOrderList = (params) => {
  return invokeAuthenticate(
    `${baseUrl}/selectOrderList`,
    {
      data: params
    },
    '1'
  );
};
// 小程序端异常配置查询
export const getAbnormalDeploysMini = (params) => {
  return invokeAuthenticate(
    `${baseUrl}/getAbnormalDeploysMini`,
    {
      data: params
    },
    '1'
  );
};
// 小程序端异常配置
export const addOrUpdateAbnormalDeployMini = (params) => {
  return invokeAuthenticate(
    `${baseUrl}/addOrUpdateAbnormalDeployMini`,
    {
      data: params
    },
    '1'
  );
};
// 查询异常统计：未揽收、未签收数量
export const findWithCountParamsMini = (params) => {
  return invokeAuthenticate(
    `${baseUrl}/findWithCountParamsMini`,
    {
      data: params
    },
    '1'
  );
};
// 小程序运单跟踪获取：未揽收、运输中、已签收、退件数量
export const queryWayBillCountMini = (params) => {
  return invokeAuthenticate(
    `${baseUrl}/queryWayBillCountMini`,
    {
      data: params
    },
    '1'
  );
};
// 小程序异常报表查询
export const findWithParamsMini = (params) => {
  return invokeAuthenticate(
    `${baseUrl}/findWithParamsMini`,
    {
      data: params
    },
    '1'
  );
};
// 小程序快件跟踪-我的快递-待揽收、运输中、已签收运单列表查询
export const searchMini = (params) => {
  return invokeAuthenticate(
    `${baseUrl}/searchMini`,
    {
      data: params
    },
    '1'
  );
};
// 小程序端：地址可达性查询
export const canArriveMini = (params) => {
  return invokeAuthenticate(
    `${baseUrl}/canArriveMini`,
    {
      data: params
    },
    '1'
  );
};
// 小程序端：中通停发地址列表查询
export const cannotArriveListMini = (params) => {
  return invokeAuthenticate(
    `${baseUrl}/cannotArriveListMini`,
    {
      data: params
    },
    '1'
  );
};
// 小程序端：平台订单解密
export const decryptByOldIdMini = (params) => {
  return invokeAuthenticate(
    `${baseUrl}/decryptByOldIdMini`,
    {
      data: params
    },
    '1'
  );
};
// 小程序端：拼多多平台订单解密签名
export const signPddMethodMini = (params) => {
  return invokeAuthenticate(
    `${baseUrl}/signPddMethodMini`,
    {
      data: params
    },
    '1'
  );
};
// 小程序端：京东平台订单解密查找子订单
export const selectOrderByMasterIdForMiniApp = (params) => {
  return invokeAuthenticate(
    `${baseUrl}/selectOrderByMasterIdForMiniApp`,
    {
      data: params
    },
    '1'
  );
};
// 小程序端：京东平台订单解密签名
export const getJdSignForMiniApp = (params) => {
  return invokeAuthenticate(
    `${baseUrl}/getJdSignForMiniApp`,
    {
      data: params
    },
    '1'
  );
};
// 小程序端：拼多多平台订单收件人姓名解密
export const pddReceiverName = (param) => {
  var pargams = {};
  pargams.method = 'POST';
  pargams.data = param;
  return invokeAsync(`${pddUrlDecrypt}/pdd/control/decrypt/v1/receiverName`, pargams);
};
// 小程序端：拼多多平台订单收件人手机号解密
export const pddReceiverPhone = (param) => {
  var pargams = {};
  pargams.method = 'POST';
  pargams.data = param;
  return invokeAsync(`${pddUrlDecrypt}/pdd/control/decrypt/v1/receiverPhone`, pargams);
};
// 小程序端：拼多多平台订单收件人地址解密
export const pddReceiverAddress = (param) => {
  var pargams = {};
  pargams.method = 'POST';
  pargams.data = param;
  return invokeAsync(`${pddUrlDecrypt}/pdd/control/decrypt/v1/address`, pargams);
};
// 小程序端：京东平台订单解密
export const getJdOrderData = (param) => {
  var pargams = {};
  pargams.method = 'POST';
  pargams.header = {
    'content-type': 'application/json',
    'x-jdcloud-date': param.date,
    'x-jdcloud-nonce': param.nonce,
    'Authorization': param.Authorization
  };
  pargams.data = param.zBody;
  return invokeAsync(`${param.url}`, pargams);
};
// 小程序pc分享面单解绑
export const deleteFaceShare = (params) => {
  return invokeAuthenticate(
    `${baseUrl}/deleteFaceShare`,
    {
      data: params
    },
    '1'
  );
};
// 小程序pc分享面单备注
export const updateRemark = (params) => {
  return invokeAuthenticate(
    `${baseUrl}/updateRemark`,
    {
      data: params
    },
    '1'
  );
};
// 小程序中通停发导出效验
export const cannotArriveLimitMini = (params) => {
  return invokeAuthenticate(
    `${baseUrl}/cannotArriveLimitMini`,
    {
      data: params
    },
    '1'
  );
};
// 小程序中通停发导出图片
export const exportMiniStopArea = (params) => {
  return invokeAuthenticate(
    `${baseUrl}/exportMiniStopArea`,
    {
      data: params
    },
    '1'
  );
};
// 小程序停发地址图片url获取
export const getMiniFileUrl = (params) => {
  return invokeAuthenticate(
    `${baseUrl}/getMiniFileUrl`,
    {
      data: params
    },
    '1'
  );
};
// 小程序停发地址最大导出数量
export const limitAddressExportMaxCount = (params) => {
  return invokeAuthenticate(
    `${baseUrl}/limitAddressExportMaxCount`,
    {
      data: params
    },
    '1'
  );
};
// 地址簿翻页
export const pageAddress = (params) => {
  return invokeAuthenticate(
    `${baseUrl}/pageAddress`,
    {
      data: params
    },
    '1'
  );
};
// 地址簿批量删除
export const deleteAddressList = (params) => {
  return invokeAuthenticate(
    `${baseUrl}/deleteAddressList`,
    {
      data: params
    },
    '1'
  );
};
// 地址簿添加/修改
export const addOrUpdateAddress = (params) => {
  return invokeAuthenticate(
    `${baseUrl}/addOrUpdateAddress`,
    {
      data: params
    },
    '1'
  );
};
// 默认店铺信息
export const getDefaultShopInfo = (params) => {
  return invokeAuthenticate(
    `${baseUrl}/invite-order/shop-info`,
    {
      data: params
    },
    '1'
  );
};
// 获取apollo配置
export const getPropertiesFromApollo = (params) => {
  return invokeAuthenticate(
    `${baseUrl}/getPropertiesFromApollo`,
    {
      data: params
    },
    '1'
  );
};
// 查询店铺授权信息
export const getShopsBaseInfoApi = (params) => {
  return invokeAuthenticate(
    `${baseUrl}/getShopsBaseInfo`,
    {
      data: params
    },
    '1'
  );
};
// 判断线上店铺是否在有效期内
export const onlineAuthShopApi = (params) => {
  return invokeAuthenticate(
    `${baseUrl}/onlineAuthShop`,
    {
      data: params
    },
    '1'
  );
};
// 获取淘宝签名
export const taobaoSignApi = (params) => {
  return invokeAuthenticate(
    `${baseUrl}/taobaoSign`,
    {
      data: params
    },
    '1'
  );
};
// 获取淘宝topToken
export const taoBaoToptokenApi = (params) => {
  return invokeAuthenticate(
    `${baseUrl}/taoBaoToptoken`,
    {
      data: params
    },
    '1'
  );
};
// 小程序端：拼多多平台订单收件人姓名解密
export const getSecTokenByBX = (param) => {
  var pargams = {};
  pargams.method = 'POST';
  pargams.data = param;
  return invokeAsync('https://eco-gw.alibaba.com/verify/getSecTokenByBX', pargams);
};
=======
export const addSendingCodeOrder = params => {
    return invokeAuthenticate(
        `${baseUrl}/sendCodeOrderAdd`,
        { data: params },
        '1'
    )
}
/**
 * 寄件码寄件下单-开启/关闭
 * @param params
 */

export const sendCodeStatus = params => {
    return invokeAuthenticate(
        `${baseUrl}/sendCodeStatus`,
        { data: params },
        '1'
    )
}
/**
 * 订单详情-邀请码订单
 * @param params
 */

export const bbkOrderDetail = params => {
    return invokeAuthenticate(
        `${baseUrl}/sendCodeStatus`,
        { data: params },
        '1'
    )
}
/**
 * 订单详情-寄件码订单
 * @param params
 */

export const sendCodeOrderDetail = params => {
    return invokeAuthenticate(
        `${baseUrl}/sendCodeOrderDetail`,
        { data: params },
        '1'
    )
}

export const queryBanners = params => {
    return invokeNoAuth(
        `${baseUrl}/queryBanners`,
        { data: params },
        '2'
    )
} // 查收寄模块 订单查询

export const pageOrdersWithMobile = params => {
    return invokeAuthenticate(
        `${baseUrl}/pageOrdersWithMobile`,
        { data: params },
        '1'
    )
} // ------------------------------------------------- 代理管理 start -----------------------------------------------------------
// 查询我的代理列表

export const getMyAgentList = params => {
    return invokeAuthenticate(
        `${baseUrl}/miniQueryAgentInfo`,
        { data: params },
        '1'
    )
} // 查询供货商列表

export const querySupplierInfo = params => {
    return invokeAuthenticate(
        `${baseUrl}/miniQuerySupplierInfo`,
        { data: params },
        '1'
    )
} // 终止合作  供货商id不传

export const updateSupplierAgentRelationship = params => {
    return invokeAuthenticate(
        `${baseUrl}/miniUpdateSupplierAgentRelationship`,
        { data: params },
        '1'
    )
} // 新增代理关系接口

export const addSupplierAgentRelationship = params => {
    return invokeAuthenticate(
        `${baseUrl}/supplierAgentRelationship/addSupplierAgentRelationship`,
        { data: params },
        '1'
    )
} // 提交代理订单

export const sumbitProxyOrder = params => {
    return invokeAuthenticate(
        `${baseUrl}/submitOrder`,
        { data: params },
        '1'
    )
} // 撤回代理订单

export const cancelProxyOrder = params => {
    return invokeAuthenticate(
        `${baseUrl}/cancelOrder`,
        { data: params },
        '1'
    )
} // 小程序扫码查询是否已存在代理关系

export const miniVerifyAgentIsExist = params => {
    return invokeAuthenticate(
        `${baseUrl}/miniVerifyAgentIsExist`,
        { data: params },
        '1'
    )
} // 修改代理申请信息

export const miniUpdateAgentInfo = params => {
    return invokeAuthenticate(
        `${baseUrl}/miniUpdateAgentInfo`,
        { data: params },
        '1'
    )
} // ------------------------------------------------- 代理管理 end-----------------------------------------------------------
// --------------------------------------------------- 拦截件模块 start ---------------------------------------------------
// 查询修改收件人信息的记录列表

export const queryUpdateAddressRecord = params => {
    return invokeAuthenticate(
        `${baseUrl}/queryUpdateAddressRecord`,
        { data: params },
        '1'
    )
} // --------------------------------------------------- 拦截件模块 end ---------------------------------------------------
// ------------------------------------------------- 对账单 start -----------------------------------------------------------
//查询协议账单

export const pageProtocolStatment = params => {
    return invokeAuthenticate(
        `${baseUrl}/pageProtocolStatment`,
        { data: params },
        '1'
    )
} //协议账单导出

export const exportStatment = params => {
    return invokeAuthenticate(
        `${baseUrl}/exportStatment`,
        { data: params },
        '1'
    )
} //协议账单导出前端轮询接口

export const pollingExportStatus = params => {
    return invokeAuthenticate(
        `${baseUrl}/pollingExportStatus`,
        { data: params },
        '1'
    )
} //查询业务员报价信息接口

export const getPriceSetting = params => {
    return invokeAuthenticate(
        `${baseUrl}/getPriceSetting`,
        { data: params },
        '1'
    )
} //提醒业务员设置报价接口

export const setPriceRemind = params => {
    return invokeAuthenticate(
        `${baseUrl}/setPriceRemind`,
        { data: params },
        '1'
    )
} // ------------------------------------------------- 对账单 end -----------------------------------------------------------
// --------------------------------------------------- 广告中心 start ---------------------------------------------------
// 广告批量获取接口

export const queryListAdInfo = param => {
    var pargams = {}
    pargams.method = 'POST'
    pargams.header = {
        'content-type': 'application/json',
        'x-zop-ns': 'ad-putting'
    }
    pargams.data = param
    return invokeAsync(`${adBaseUrl}/listAdInfo`, pargams)
} // 行为事件上报接口

export const reportAdEvent = param => {
    var pargams = {}
    pargams.method = 'POST'
    pargams.header = {
        'content-type': 'application/json',
        'x-zop-ns': 'ad-putting'
    }
    pargams.data = param
    return invokeAsync(`${adBaseUrl}/reportEvent`, pargams)
} // 灰度接口

export const grayApi = param => {
    var pargams = {}
    pargams.method = 'POST'
    pargams.header = { 'x-zop-ns': 'ad-putting' }
    pargams.data = param
    return invokeAsync(`${baseUrl}/kdgjxcx/decision`, pargams)
} // --------------------------------------------------- 广告中心 end ---------------------------------------------------
// 获取面单列表

export const getSheetListApi = params => {
    // return invokeAuthenticate(`http://yapi.dev.ztosys.com/mock/2334/getSheetInfo`, {
    return invokeAuthenticate(
        `${baseUrl}/getSheetInfo`,
        { data: params },
        '1'
    )
} // 小程序充值计价

export const getPayPriceApi = params => {
    // return invokeAuthenticate(`http://yapi.dev.ztosys.com/mock/2334/getPayPrice`, {
    return invokeAuthenticate(
        `${baseUrl}/getPayPrice`,
        { data: params },
        '1'
    )
} // 小程序唤起支付

export const createMiniOrderApi = params => {
    // return invokeAuthenticate(`http://yapi.dev.ztosys.com/mock/2334/createMiniOrder`, {
    return invokeAuthenticate(
        `${baseUrl}/createMiniOrder`,
        { data: params },
        '1'
    )
} // 小程序唤起支付

export const toPayApi = params => {
    // return invokeAuthenticate(`http://yapi.dev.ztosys.com/mock/2334/toPay`, {
    return invokeAuthenticate(
        `${baseUrl}/toPay`,
        { data: params },
        '1'
    )
} // 小程序充值记录

export const chargeHistoryApi = params => {
    // return invokeAuthenticate(`http://yapi.dev.ztosys.com/mock/2334/list`, {
    return invokeAuthenticate(
        `${baseUrl}/list`,
        { data: params },
        '1'
    )
} // 小程序取消订单

export const cancelOrderApi = params => {
    // return invokeAuthenticate(`http://yapi.dev.ztosys.com/mock/2334/cancelMiniOrder`, {
    return invokeAuthenticate(
        `${baseUrl}/cancelMiniOrder`,
        { data: params },
        '1'
    )
}
// 查收寄模块 订单查询

export const getBills = params => {
    return invokeAuthenticate(
        `${baseUrl}/getBills`,
        { data: params },
        '1'
    )
}
// 小程序运单轨迹查询

export const getTraceInfo = params => {
	// return invokeAuthenticate(`https://zsmp.dev.ztosys.com/fat/mock/kdgjxcx/getTraceInfo`,
	return invokeAuthenticate(
        `${baseUrl}/getTraceInfo`,
        { data: params },
        '1'
    )
}
// 小程序打印时电子面单查询

export const getUserElectrialInfoMini = params => {
    return invokeAuthenticate(
        `${baseUrl}/getUserElectrialInfoMini`,
        { data: params },
        '1'
    )
}

// 小程序提交给快递员
export const zztOrderNumberBatWithIncrements = params => {
    return invokeAuthenticate(
        `${baseUrl}/zztOrderNumberBatWithIncrements`,
        { data: params },
        '1'
    )
}
// 小程序新增订单接口
export const addOrderMiniNew = params => {
    return invokeAuthenticate(
        `${baseUrl}/addOrderMiniNew`,
        { data: params },
        '1'
    )
}
// 获取小程序打印模版自定义配置
export const getMiniTemplateFields = params => {
    return invokeAuthenticate(
        `${baseUrl}/getMiniTemplateFields`,
        { data: params },
        '1'
    )
}
// 小程序获取模板列表
export const queryMiniTemplatesNew = params => {
    return invokeAuthenticate(
        `${baseUrl}/queryMiniTemplatesNew`,
        { data: params },
        '1'
    )
}
// 保存模板
export const savaOrUpdateMiniTemplateFields = params => {
    return invokeAuthenticate(
        `${baseUrl}/savaOrUpdateMiniTemplateFields`,
        { data: params },
        '1'
    )
}
// 小程序取号接口
export const getBillCodeAhead = params => {
    return invokeAuthenticate(
        `${baseUrl}/getBillCodeAhead`,
        { data: params },
        '1'
    )
}
// 小程序电子面单
export const queryElectronicMini = params => {
    return invokeAuthenticate(
        `${baseUrl}/queryElectronicMini`,
        { data: params },
        '1'
    )
}
// 小程序原单重打接口
export const rePrintMiniAppOrder = params => {
    return invokeAuthenticate(
        `${baseUrl}/rePrintMiniAppOrder`,
        { data: params },
        '1'
    )
}
// 订单详情V2
export const selectOrderInfoV2 = params => {
    return invokeAuthenticate(
        `${baseUrl}/selectOrderInfoV2`,
        { data: params },
        '1'
    )
}
// 小程序打印效验
export const checkPrintOrderMini = params => {
    return invokeAuthenticate(
        `${baseUrl}/checkPrintOrderMini`,
        { data: params },
        '1'
    )
}
// 小程序订单编辑
export const editMiniOrder = params => {
    return invokeAuthenticate(
        `${baseUrl}/editMiniOrder`,
        { data: params },
        '1'
    )
}
// 小程序订单列表
export const selectOrderList = params => {
    return invokeAuthenticate(
        `${baseUrl}/selectOrderList`,
        { data: params },
        '1'
    )
}
// 小程序端异常配置查询
export const getAbnormalDeploysMini = params => {
    return invokeAuthenticate(
        `${baseUrl}/getAbnormalDeploysMini`,
        { data: params },
        '1'
    )
}
// 小程序端异常配置
export const addOrUpdateAbnormalDeployMini = params => {
    return invokeAuthenticate(
        `${baseUrl}/addOrUpdateAbnormalDeployMini`,
        { data: params },
        '1'
    )
}
// 查询异常统计：未揽收、未签收数量
export const findWithCountParamsMini = params => {
    return invokeAuthenticate(
        `${baseUrl}/findWithCountParamsMini`,
        { data: params },
        '1'
    )
}
// 小程序运单跟踪获取：未揽收、运输中、已签收、退件数量
export const queryWayBillCountMini = params => {
    return invokeAuthenticate(
        `${baseUrl}/queryWayBillCountMini`,
        { data: params },
        '1'
    )
}
// 小程序异常报表查询
export const findWithParamsMini = params => {
    return invokeAuthenticate(
        `${baseUrl}/findWithParamsMini`,
        { data: params },
        '1'
    )
}
// 小程序快件跟踪-我的快递-待揽收、运输中、已签收运单列表查询
export const searchMini = params => {
    return invokeAuthenticate(
        `${baseUrl}/searchMini`,
        { data: params },
        '1'
    )
}
// 小程序端：地址可达性查询
export const canArriveMini = params => {
    return invokeAuthenticate(
        `${baseUrl}/canArriveMini`,
        { data: params },
        '1'
    )
}
// 小程序端：中通停发地址列表查询
export const cannotArriveListMini = params => {
    return invokeAuthenticate(
        `${baseUrl}/cannotArriveListMini`,
        { data: params },
        '1'
    )
}
// 小程序端：平台订单解密
export const decryptByOldIdMini = params => {
    return invokeAuthenticate(
        `${baseUrl}/decryptByOldIdMini`,
        { data: params },
        '1'
    )
}
// 小程序端：拼多多平台订单解密签名
export const signPddMethodMini = params => {
    return invokeAuthenticate(
        `${baseUrl}/signPddMethodMini`,
        { data: params },
        '1'
    )
}
// 小程序端：京东平台订单解密查找子订单
export const selectOrderByMasterIdForMiniApp = params => {
    return invokeAuthenticate(
        `${baseUrl}/selectOrderByMasterIdForMiniApp`,
        { data: params },
        '1'
    )
}
// 小程序端：京东平台订单解密签名
export const getJdSignForMiniApp = params => {
    return invokeAuthenticate(
        `${baseUrl}/getJdSignForMiniApp`,
        { data: params },
        '1'
    )
}
// 小程序端：拼多多平台订单收件人姓名解密
export const pddReceiverName = param => {
    var pargams = {}
    pargams.method = 'POST'
    pargams.data = param
    return invokeAsync(`${pddUrlDecrypt}/pdd/control/decrypt/v1/receiverName`, pargams)
}
// 小程序端：拼多多平台订单收件人手机号解密
export const pddReceiverPhone = param => {
    var pargams = {}
    pargams.method = 'POST'
    pargams.data = param
    return invokeAsync(`${pddUrlDecrypt}/pdd/control/decrypt/v1/receiverPhone`, pargams)
}
// 小程序端：拼多多平台订单收件人地址解密
export const pddReceiverAddress = param => {
    var pargams = {}
    pargams.method = 'POST'
    pargams.data = param
    return invokeAsync(`${pddUrlDecrypt}/pdd/control/decrypt/v1/address`, pargams)
}
// 小程序端：京东平台订单解密
export const getJdOrderData = param => {
    var pargams = {}
    pargams.method = 'POST'
	pargams.header = {
	    'content-type': 'application/json',
	    'x-jdcloud-date': param.date,
		'x-jdcloud-nonce': param.nonce,
		'Authorization': param.Authorization
	}
    pargams.data = param.zBody
    return invokeAsync(`${param.url}`, pargams)
}
// 小程序pc分享面单解绑
export const deleteFaceShare = params => {
    return invokeAuthenticate(
        `${baseUrl}/deleteFaceShare`,
        { data: params },
        '1'
    )
}
// 小程序pc分享面单备注
export const updateRemark = params => {
    return invokeAuthenticate(
        `${baseUrl}/updateRemark`,
        { data: params },
        '1'
    )
}
// 小程序中通停发导出效验
export const cannotArriveLimitMini = params => {
    return invokeAuthenticate(
        `${baseUrl}/cannotArriveLimitMini`,
        { data: params },
        '1'
    )
}
// 小程序中通停发导出图片
export const exportMiniStopArea = params => {
    return invokeAuthenticate(
        `${baseUrl}/exportMiniStopArea`,
        { data: params },
        '1'
    )
}
// 小程序停发地址图片url获取
export const getMiniFileUrl = params => {
    return invokeAuthenticate(
        `${baseUrl}/getMiniFileUrl`,
        { data: params },
        '1'
    )
}
// 小程序停发地址最大导出数量
export const limitAddressExportMaxCount = params => {
    return invokeAuthenticate(
        `${baseUrl}/limitAddressExportMaxCount`,
        { data: params },
        '1'
    )
}
// 地址簿翻页
export const pageAddress = params => {
    return invokeAuthenticate(
        `${baseUrl}/pageAddress`,
        { data: params },
        '1'
    )
}
// 地址簿批量删除
export const deleteAddressList = params => {
    return invokeAuthenticate(
        `${baseUrl}/deleteAddressList`,
        { data: params },
        '1'
    )
}
// 地址簿添加/修改
export const addOrUpdateAddress = params => {
    return invokeAuthenticate(
        `${baseUrl}/addOrUpdateAddress`,
        { data: params },
        '1'
    )
}
// 默认店铺信息
export const getDefaultShopInfo = params => {
    return invokeAuthenticate(
        `${baseUrl}/invite-order/shop-info`,
        { data: params },
        '1'
    )
}
// 获取apollo配置
export const getPropertiesFromApollo = params => {
    return invokeAuthenticate(
        `${baseUrl}/getPropertiesFromApollo`,
        { data: params },
        '1'
    )
}
// 查询店铺授权信息
export const getShopsBaseInfoApi = params => {
    return invokeAuthenticate(
        `${baseUrl}/getShopsBaseInfo`,
        { data: params },
        '1'
    )
}
// 判断线上店铺是否在有效期内
export const onlineAuthShopApi = params => {
    return invokeAuthenticate(
        `${baseUrl}/onlineAuthShop`,
        { data: params },
        '1'
    )
}
// 获取淘宝签名
export const taobaoSignApi = params => {
    return invokeAuthenticate(
        `${baseUrl}/taobaoSign`,
        { data: params },
        '1'
    )
}
// 获取淘宝topToken
export const taoBaoToptokenApi = params => {
    return invokeAuthenticate(
        `${baseUrl}/taoBaoToptoken`,
        { data: params },
        '1'
    )
}
// 小程序端：拼多多平台订单收件人姓名解密
export const getSecTokenByBX = param => {
    var pargams = {}
    pargams.method = 'POST'
    pargams.data = param
    return invokeAsync('https://eco-gw.alibaba.com/verify/getSecTokenByBX', pargams)
}
>>>>>>> 55c1e08 (fix: 寄件码修海)
