# AI Fracture Classification Website

这是一个适合 GitHub Pages 部署的静态网页版本：

- 中 / 英 / 韩三语
- 手机、平板、电脑自适应
- 支持上传 X-ray 图片
- 展示 Top-3 预测结果

注意：当前 `app.js` 是静态演示预测，不是真正医学模型。真正高准确率版本需要：

1. 把 PyTorch 模型部署成后端 API，例如 Render / Hugging Face Spaces / Railway；或
2. 把模型转换成 ONNX / TensorFlow.js，在浏览器运行。

## GitHub Pages 部署

1. 新建 GitHub repository
2. 上传 `index.html`, `styles.css`, `app.js`, `README.md`
3. Settings → Pages → Deploy from a branch
4. Branch 选择 `main`，folder 选择 `/root`
5. 保存后等待生成网址
