// 引入广告模块
const ad = require('./utils/ad')

App({
	/**
	 * 当小程序初始化完成时，会触发 onLaunch（全局只触发一次）
	 */
	onLaunch: function () {
		// 初始化下载配置
		ad.initDownloadConfig()

		// 其他初始化代码...
	},

	/**
	 * 当小程序启动，或从后台进入前台显示，会触发 onShow
	 */
	onShow: function (options) {},

	/**
	 * 当小程序从前台进入后台，会触发 onHide
	 */
	onHide: function () {},

	/**
	 * 当小程序发生脚本错误，或者 api 调用失败时，会触发 onError 并带上错误信息
	 */
	onError: function (msg) {},

	globalData: {
		// 其他全局数据...
		legalDomains: [],
		proxyDomain: ''
	}
})
