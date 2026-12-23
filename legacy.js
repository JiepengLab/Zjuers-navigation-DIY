// The original slot IDs are localStorage keys. Keep the order and empty slots intact.
const Legacy = (() => {
 const source = 'diy';
 const groups = [
  ["cat1","浙大 · 教学",[
   ["xzzd","学在浙大","https://courses.zju.edu.cn/user/index"],
   ["jww","教务网","http://jwbinfosys.zju.edu.cn/"],
   ["cls","查老师","https://chalaoshi.de/"],
   ["jxgl","教学管理","http://zdbk.zju.edu.cn/jwglxt/xtgl/index_initMenu.html"],
   ["zykt","智云课堂","https://classroom.zju.edu.cn/"],
   ["wsbm","网上报名","http://zdbk.zju.edu.cn/kszx/index/initMenu.zf"],
   ["jjw_yjs","教务网(研)","http://grs.zju.edu.cn/allogene/page/home.htm"],
   ["yzzd","研在浙大","https://research.zju.edu.cn/"],
   ["pta","PTA","https://pintia.cn/problem-sets?tab=0"],
   ["sztzw","素质拓展网","http://sztz.zju.edu.cn/"],
   ["jxzygl","教学资源管理","https://zjuers.com/rd?url=http://jxzygl.zju.edu.cn/zypt/teacher/home"],
   ["grkbcx","个人课表查询","http://appservice.zju.edu.cn/zdjw/grkb"]
  ]],
  ["cat2","浙大 · 信息化服务",[
   ["rvpn","RVPN","https://rvpn.zju.edu.cn/"],
   ["webvpn","WebVPN","https://webvpn.zju.edu.cn/"],
   ["swrz","上网认证","http://net3.zju.edu.cn/"],
   ["zbrj","正版软件","http://ms.zju.edu.cn/"],
   ["zdyx","浙大邮箱","https://zjuem.zju.edu.cn/"],
   ["wfgl","网费管理","https://myvpn.zju.edu.cn/"],
   ["zdyp","浙大云盘","https://pan.zju.edu.cn/zjusso/"],
   ["zdyq","浙大语雀","https://yuque.zju.edu.cn/"],
   ["zdbd","浙大表单","https://form.zju.edu.cn/"],
   ["zdfwpt","浙大服务平台","https://service.zju.edu.cn/"],
   ["swfww","校务服务网","http://xwfw.zju.edu.cn/"],
   ["zhfww","综合服务网","http://zhfw.zju.edu.cn/"]
  ]],
  ["cat3","浙大 · 其它",[
   ["cc98campus","CC98","https://www.cc98.org/"],
   ["nhd","NexusHD","http://www.nexushd.org/"],
   ["ddxyq","朵朵校友圈","https://www.duoduo.link/"],
   ["98webvpn","CC98(校外)","http://www-cc98-org-s.webvpn.zju.edu.cn:8001/"],
   ["eta","ETA","http://eta.zju.edu.cn/"],
   ["bccx","班车查询","http://www.life.zju.edu.cn/_web/_apps/lightapp/busQuery/mobile/app/pub/index.html"],
   ["tzzd","团在浙大","http://tzzd.zju.edu.cn/"],
   ["jcc","计财处","http://cwcx.zju.edu.cn/WFManager/login.jsp"],
   ["jyfw","就业服务","http://www.career.zju.edu.cn/"],
   ["xydt","校园地图","https://map.zju.edu.cn/"],
   ["bksy","本科生院","https://bksy.zju.edu.cn/"],
   ["styjzs","食堂拥挤指数","http://zulg.zju.edu.cn/monitor/show.html"]
  ]],
  ["cat4","学术搜索 · 查重",[
   ["zdtsg","浙大图书馆","http://libweb.zju.edu.cn/"],
   ["qsxsss","求是学术搜索","https://zju.summon.serialssolutions.com/"],
   ["zgzw","中国知网","https://www.cnki.net/"],
   ["ggxs","谷歌学术","https://scholar.google.com/"],
   ["byxs","必应学术","https://cn.bing.com/academic"],
   ["bdxs","百度学术","https://xueshu.baidu.com/"],
   ["wpw","维普网","http://www.cqvip.com/"],
   ["axs","爱学术","https://www.ixueshu.com/"],
   ["wfsj","万方数据","https://www.wanfangdata.com.cn/index.html"],
   ["github","Github","https://github.com/"],
   ["webofscience","WOS","https://www.webofscience.com/"],
   ["scihub","Sci-Hub","https://sci-hub.ru/"]
  ]],
  ["cat5","实用工具",[
   ["ygmh","一个木函","https://ol.woobx.cn/"],
   ["qqtool","在线工具箱","https://tool.browser.qq.com/"],
   ["tgxz","听歌下载","http://www.xmsj.org/"],
   ["bdfy","百度翻译","https://fanyi.baidu.com/"],
   ["ggfy","谷歌翻译","https://translate.google.com/"],
   ["slcfy","缩略词复原","https://lab.magiconch.com/nbnhhsh/"],
   ["dwz","短网址工具","https://sina.lt/"],
   ["QRcodetool","二维码生成器","https://cli.im/text"],
   ["wjkt","文件空投","https://airportal.cn/"],
   ["wjgszh","文件格式转换","https://convertio.co/zh/"],
   ["pdftool","PDF工具箱","https://www.ilovepdf.com/zh-cn"],
   ["imgedit","在线图片编辑","https://www.iloveimg.com/zh-cn"]
  ]],
  ["cat6","学习 · 影视",[
   ["mooc","MOOC","https://www.icourse163.org/"],
   ["zhs","智慧树","https://www.zhihuishu.com/"],
   ["xxqg","学习强国","https://www.xuexi.cn/"],
   ["bilibili","Bilibili","https://www.bilibili.com/"],
   ["aqy","爱奇艺","https://www.iqiyi.com/"],
   ["txsp","腾讯视频","https://v.qq.com/"],
   ["yk","优酷","https://www.youku.com/"],
   ["mgtv","芒果TV","https://www.mgtv.com/"],
   ["ysw","CCTV","https://tv.cctv.com/"],
   ["hyzb","虎牙直播","https://www.huya.com/"],
   ["dyzb","斗鱼直播","https://www.douyu.com/"],
   ["qety","企鹅体育","https://live.qq.com/"]
  ]],
  ["cat7","实用工具",[
   ["txwd","腾讯文档","https://docs.qq.com/desktop/"],
   ["bdwk","百度文库","https://wenku.baidu.com/"],
   ["xiumi","秀米","https://xiumi.us/"],
   ["wolfram","Wolfram","https://www.wolframalpha.com/"],
   ["myscript","Myscript","https://webdemo.myscript.com/"],
   ["geogebra","Geogebra","https://www.geogebra.org/"],
   ["wjx","问卷星","https://www.wjx.cn/"],
   ["flvdl","视频下载","https://bilibili.iiilab.com/"],
   ["zzgj","站长工具","https://tool.chinaz.com/"]
  ]],
  ["cat8","社交 · 娱乐",[
   ["zhihu","知乎","https://www.zhihu.com/hot"],
   ["db","豆瓣","https://www.douban.com/"],
   ["nga","NGA","https://bbs.nga.cn/"],
   ["wbrs","微博热搜","https://s.weibo.com/top/summary"],
   ["txty","腾讯体育","https://sports.qq.com/"],
   ["hpw","虎扑网","https://www.hupu.com/"],
   ["Pixivic","Pixivic","https://pixivic.com/"],
   ["jd","京东商城","https://www.jd.com/"],
   ["taobao","淘宝网","https://www.taobao.com/"]
  ]],
  ["cat9","其它 · 关于本站",[
   ["wlcs","网络测速","https://www.speedtest.cn/"],
   ["sshb","实时航班","https://zh.flightaware.com/live/"],
   ["zxbdsm","在线病毒扫描","https://www.virscan.org/"],
   ["zdxl","浙大校历","https://zjuers.com/banner/%E6%B5%99%E6%B1%9F%E5%A4%A7%E5%AD%A62023-2024%E5%AD%A6%E5%B9%B4%E6%A0%A1%E5%8E%86.pdf"],
   ["about","校网测速","http://speedtest.zju.edu.cn/"],
   ["ssyqsm","浙大黄页","https://zhfw.zju.edu.cn/65686/list.htm"],
   ["searchHelp","搜索引擎说明","https://www.cc98.org/topic/4979979"],
   ["aboutFeedback","关于本站&反馈","https://zjuers.com/about"],
   ["blackmode","# 深色模式 #",""]
  ]]
 ];
 const engines = [["百度","https://www.baidu.com/s?ie=utf-8&wd=","./images/logo.jpg"],["谷歌","https://www.google.com/search?q=","./images/logo_2.jpg"],["必应","https://cn.bing.com/search?q=","./images/logo_3.jpg"],["360","https://www.so.com/s?q=","./images/logo_4.jpg"],["浙大通","https://s1.zju.edu.cn/search/all.do?words=","./images/logo_6.jpg"],["搜狗","https://www.sogou.com/web?query=","./images/logo_5.jpg"],["知乎","https://www.zhihu.com/search?q=","./images/logo_7.jpg"],["有道","https://dict.youdao.com/w/eng/","./images/logo_8.jpg"],["B站","https://search.bilibili.com/all?keyword=","./images/logo_9.jpg"],["CSDN","https://so.csdn.net/so/search/s.do?q=","./images/logo_11.jpg"],["Github","https://github.com/search?q=","./images/logo_12.jpg"],["GH镜","https://githubfast.com/search?q=","./images/logo_12.jpg"],["学术词","http://termonline.cn/search?k=","./images/logo_14.jpg"],["谷歌镜","https://zjuguge.zjutop.asia/search?q=","./images/logo_2.jpg"],["学术镜","https://scholar.lanfanshu.cn/scholar?&q=","./images/logo_2.jpg"],["学术2","https://sc.panda321.com/scholar?q=","./images/logo_2.jpg"],["wiki镜","https://wikizh.zjutop.asia/wiki/","./images/logo_15.ico"],["英文镜","https://wikien.zjutop.asia/wiki/","./images/logo_15.ico"]];
 const preference = 'qiushi.home.v1';
 function get(key) {
  try { return localStorage.getItem(key) } catch { return null }
 }
 function url(value) {
  try {
   const u = new URL(value.trim());
   return /^https?:$/i.test(u.protocol) && !u.username && !u.password ? u.href : '';
  } catch { return '' }
 }
 function read() {
  return groups.map(([key,title,slots]) => {
   const name = get(key);
   const rows = slots.map(([id,n,u]) => {
    const raw = get(id), split = raw?.indexOf('|') ?? -1;
    if (split < 0) return {id,n,u:url(u),changed:false};
    const address = raw.slice(split+1).trim();
    return {id,n:raw.slice(0,split),u:url(address),address,changed:true};
   });
   return {key,name:name ?? title,rows,changed:name !== null || rows.some(r=>r.changed)};
  });
 }
 function snapshot() {
  const sections = read().filter(g=>g.changed).map(g=>({
   name:g.name.trim() || '自定义', key:g.key,
   rows:g.rows.filter(r=>r.n.trim() && r.u).map(({n,u,changed})=>({n,u,changed}))
  }));
  return {sections,items:sections.flatMap(g=>g.rows.filter(r=>r.changed).map(({n,u})=>({n,u})))};
 }
 function useClassic() {
  const params = new URLSearchParams(location.search);
  if (window !== window.top || ['go','mini','move','bridge','modern'].some(k=>params.has(k))) return false;
  const view = params.get('view');
  if (view === 'modern' || view === 'classic') {
   try {
    localStorage.setItem(preference,view);
    params.delete('view');
    history.replaceState(null,'',location.pathname+(params.size?'?'+params:'')+location.hash);
   } catch {}
   return view === 'classic';
  }
  const saved = get(preference);
  if (saved === 'modern' || saved === 'classic') return saved === 'classic';
  if (source === 'diy' && engines.some(([,u])=>get('searchEngine')?.split(',')[0] === u)) return true;
  if (source !== 'diy' && /^[a-zA-Z0-9_-]+[|][0-9]+$/.test(get('theme') || '')) return true;
  return groups.some(([key,,slots])=>get(key)!==null || slots.some(([id])=>get(id)?.includes('|')));
 }
 return {source,engines,get,url,read,snapshot,useClassic};
})();
