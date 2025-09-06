var t = getApp(), e = (wx.getSystemInfoSync());

Page({
    data: {
        type: "",
        height: "",
        toView: "",
        platform: ""
    },
    onLoad: function(a) {
        var i = this;
        "save" == a.type ? this.setData({
            type: a.type,
            platform: wx.getSystemInfoSync().platform
        }) : this.setData({
            type: a.type,
            height: e.screenHeight - e.statusBarHeight - 44
        }, function() {
            setTimeout(function() {
                i.setData({
                    toView: a.into || ""
                });
            }, 100);
        });
    }
});