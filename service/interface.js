import { profileGetMiniAppShops, getGPSAddress } from '../utils/service';
import regeneratorRuntime from '../libs/regenerator';
import { showToast } from '../utils/util'; // 获取店铺列表

export let getShopsData = async (param) => {
    const _param = param
        ? param
        : {
              shopName: '',
              pageSize: 100,
              pageNumber: 1,
              isEffective: 1
          };

    let array = [];
    let arrayId = [];
    let data = {
        shopList: array,
        shopIdList: arrayId
    };

    try {
        const res = await profileGetMiniAppShops(_param);

        if (res.status) {
            let list = res.list;
            // list.unshift({
            //     shopId: '',
            //     isEffective: '1',
            //     shopName: '选择全部'
            // });
            list.forEach((item, i) => {
                if (item.isEffective === '1' && (item.paltformId !== 'Jd' && item.paltformId !== 'Pdd' && item.paltformId !== 'LuBan' && item.paltformId !== 'KuaiShou' && item.paltformId !== 'YouZan')) {
                    array.push(item);
                    arrayId.push(item.shopId);
                }
            });
        } else {
            showToast('获取店铺失败', '/static/pages/images/info_circle.png');
        }
    } catch (err) {
        console.warn('获取店铺列表', err);
    }

    return data;
};
