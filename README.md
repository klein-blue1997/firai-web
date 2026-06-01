# 杉木智林 FirAI

杉木人工林生长与经营决策支持系统的前端原型。

当前版本是可点击、可填写、可展示结果的交互式 Demo，暂未连接后端，也不会真实调用 SORTIE。页面中的模拟结果使用预设演示数据。

## 技术栈

- React
- Vite
- Tailwind CSS
- Recharts
- lucide-react

## 本地运行

```bash
npm install
npm run dev
```

打开 Vite 输出的本地地址，通常是：

```text
http://localhost:5173/
```

## 构建

```bash
npm run build
```

构建产物会生成在 `dist/` 目录。

## 部署到 Vercel

1. 把本目录 `firai-web` 推送到 GitHub 仓库。
2. 登录 Vercel。
3. 选择 `New Project`，导入这个 GitHub 仓库。
4. Vercel 会识别为 Vite 项目。配置如下：
   - Build Command: `npm run build`
   - Output Directory: `dist`
5. 点击 `Deploy`。

部署完成后会得到公网链接，别人可以直接访问。

## 后续接入 SORTIE 的方向

后续不建议把 SORTIE 直接放在 Vercel 前端里运行。推荐保留此前端作为公网界面，另建后端服务负责：

- 接收样地参数和间伐方案
- 生成 SORTIE 输入 XML
- 调用 SORTIE 运行器
- 解析输出文件
- 返回结果页所需 JSON 数据

前端的 `Results` 页面目前使用预设数据，后续可替换为后端 API 返回的数据。
