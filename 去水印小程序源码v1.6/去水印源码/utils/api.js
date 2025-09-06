module.exports = {
  // 接口如遇到失效可自行开通
  // 接口作者：onecat2099
  // 自助开通地址：https://api.mz9.top
  // 按需计费：https://api.mz9.top/api/qsy/index.php?apikey=平台申请的密钥&source=&url=
  // 包点数解析：https://api.mz9.top/api/jiexi/index.php?apikey=平台申请的密钥&source=&url=
  // 包月解析：https://api.mz9.top/api/analysis/index.php?apikey=平台申请的密钥&source=&url=



  // 以下是包点数解析
  analysis: function (e, t, i) {
    wx.request({
      url: "https://api.mz9.top/api/jiexi/index.php?apikey=637dc438-7f75-5cbd-1239-53d634fe1ff0639a964f&source=&url=",
      method: "GET",
      data: {
        url: e
      },
      header: {
        "content-type": "application/x-www-form-urlencoded"
      },
      success: function (e) {
        t(e)
      },
      fail: function (e) {
        i("网络有问题")
      }
    })
  }
};