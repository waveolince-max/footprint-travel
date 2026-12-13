# DataV 中国地图数据

文件：china.json（保留下载原始内容，未修改边界）
来源：阿里云 DataV GeoAtlas https://datav.aliyun.com/portal/
下载地址：https://geo.datav.aliyun.com/areas_v3/bound/100000_full.json
获取日期：2026-10-29

结构核对：非空 FeatureCollection，共 35 个要素；34 个具名行政区域，及一个 name 为空、adchar=JD、adcode=100000_JD 的附属要素。全部包含 geometry，广西 adcode=450000。附属要素保持渲染，不启用省份点击交互。

许可备注：来源公开可下载不等于已获得任意用途授权；当前按用户指定方案用于本地学习演示。公开部署前仍需核对来源使用条款、使用授权、地图完整性与地图合规要求。结构校验不代表这些核对已完成。

如需重新获取：从上述 GeoAtlas 来源导出中国省级 GeoJSON，保存为 public/maps/china.json；保持 FeatureCollection 和行政区 properties.name/adcode。运行时使用 Vite BASE_URL 读取，不依赖外部地图服务。失败时可重试或使用广西备用入口。
