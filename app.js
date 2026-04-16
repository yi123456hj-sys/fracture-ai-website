const translations = {
  zh: {
    badge: 'Medical AI · X-ray Image Analysis',
    title: 'AI 骨折类型识别系统',
    subtitle: '上传 X-ray 图片，系统将返回 Top-3 预测结果、置信度和辅助建议。',
    start: '开始上传图片', uploadTitle: '上传 X-ray 图片',
    uploadDesc: '支持 JPG、PNG、WEBP。请尽量上传清晰、无遮挡的影像。',
    choose: '选择或拖拽图片', chooseHint: '图片不会上传到服务器，当前版本在浏览器本地演示。',
    resultTitle: '预测结果 Top-3', waiting: '等待上传图片...', analyzing: '正在分析图片...',
    noticeTitle: '重要说明：',
    noticeText: 'GitHub Pages 只能运行静态网页。真正高准确率模型需要连接后端 API 或把模型转换为 ONNX / TensorFlow.js。',
    classesTitle: '支持的骨折类别', footer: '仅用于研究和教学，不可替代医生诊断。'
  },
  en: {
    badge: 'Medical AI · X-ray Image Analysis',
    title: 'AI Fracture Classification System',
    subtitle: 'Upload an X-ray image to receive Top-3 predictions, confidence scores, and assistant guidance.',
    start: 'Upload Image', uploadTitle: 'Upload X-ray Image',
    uploadDesc: 'JPG, PNG, and WEBP are supported. Use a clear and unobstructed image.',
    choose: 'Choose or drag an image', chooseHint: 'Images are not uploaded to a server. This static version runs a browser demo.',
    resultTitle: 'Top-3 Predictions', waiting: 'Waiting for image upload...', analyzing: 'Analyzing image...',
    noticeTitle: 'Important: ',
    noticeText: 'GitHub Pages only hosts static websites. A high-accuracy model requires a backend API or an ONNX / TensorFlow.js model.',
    classesTitle: 'Supported Fracture Classes', footer: 'For research and education only. Not a substitute for medical diagnosis.'
  },
  ko: {
    badge: 'Medical AI · X-ray Image Analysis',
    title: 'AI 골절 유형 분류 시스템',
    subtitle: 'X-ray 이미지를 업로드하면 Top-3 예측 결과와 신뢰도를 보여줍니다.',
    start: '이미지 업로드', uploadTitle: 'X-ray 이미지 업로드',
    uploadDesc: 'JPG, PNG, WEBP를 지원합니다. 선명한 이미지를 업로드하세요.',
    choose: '이미지 선택 또는 드래그', chooseHint: '이미지는 서버로 업로드되지 않습니다. 현재 버전은 브라우저 데모입니다.',
    resultTitle: 'Top-3 예측 결과', waiting: '이미지 업로드 대기 중...', analyzing: '이미지 분석 중...',
    noticeTitle: '중요 안내: ',
    noticeText: 'GitHub Pages는 정적 웹사이트만 실행합니다. 높은 정확도의 실제 모델은 백엔드 API 또는 ONNX / TensorFlow.js 모델이 필요합니다.',
    classesTitle: '지원 골절 클래스', footer: '연구 및 교육용이며 의사의 진단을 대체할 수 없습니다.'
  }
};

const classes = [
  'Avulsion fracture', 'Comminuted fracture', 'Fracture Dislocation', 'Greenstick fracture',
  'Hairline Fracture', 'Impacted fracture', 'Longitudinal fracture', 'Oblique fracture',
  'Pathological fracture', 'Spiral Fracture'
];

const input = document.getElementById('imageInput');
const preview = document.getElementById('preview');
const statusBox = document.getElementById('status');
const resultsBox = document.getElementById('results');
const languageSelect = document.getElementById('languageSelect');
const dropZone = document.getElementById('dropZone');

document.getElementById('year').textContent = new Date().getFullYear();

document.getElementById('classList').innerHTML = classes
  .map(name => `<div class="class-chip">${name}</div>`).join('');

function setLanguage(lang) {
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.dataset.i18n;
    if (translations[lang][key]) el.textContent = translations[lang][key];
  });
}

languageSelect.addEventListener('change', e => setLanguage(e.target.value));
setLanguage('zh');

function demoPredict(file) {
  // 静态网页演示算法：不是医学模型。真实准确率版本请连接后端模型 API。
  const seedText = `${file.name}-${file.size}-${file.lastModified}`;
  let seed = 0;
  for (const ch of seedText) seed = (seed * 31 + ch.charCodeAt(0)) >>> 0;
  const shuffled = [...classes].sort((a, b) => {
    const va = Math.sin(seed + a.length * 97) * 10000;
    const vb = Math.sin(seed + b.length * 97) * 10000;
    return (vb - Math.floor(vb)) - (va - Math.floor(va));
  });
  const p1 = 0.52 + ((seed % 180) / 1000);
  const p2 = 0.18 + (((seed >> 3) % 140) / 1000);
  const p3 = Math.max(0.06, 1 - p1 - p2);
  return [
    { label: shuffled[0], prob: p1 },
    { label: shuffled[1], prob: p2 },
    { label: shuffled[2], prob: p3 }
  ];
}

function renderResults(preds) {
  statusBox.textContent = '';
  resultsBox.innerHTML = preds.map(item => {
    const pct = Math.round(item.prob * 100);
    return `<div class="result-item">
      <div class="result-top"><span>${item.label}</span><span>${pct}%</span></div>
      <div class="bar"><div class="fill" style="width:${pct}%"></div></div>
    </div>`;
  }).join('');
}

function handleFile(file) {
  if (!file || !file.type.startsWith('image/')) return;
  const lang = languageSelect.value;
  statusBox.textContent = translations[lang].analyzing;
  resultsBox.innerHTML = '';
  const reader = new FileReader();
  reader.onload = e => {
    preview.src = e.target.result;
    preview.style.display = 'block';
    setTimeout(() => renderResults(demoPredict(file)), 500);
  };
  reader.readAsDataURL(file);
}

input.addEventListener('change', e => handleFile(e.target.files[0]));
['dragenter', 'dragover'].forEach(eventName => {
  dropZone.addEventListener(eventName, e => { e.preventDefault(); dropZone.style.background = '#f1f7ff'; });
});
['dragleave', 'drop'].forEach(eventName => {
  dropZone.addEventListener(eventName, e => { e.preventDefault(); dropZone.style.background = ''; });
});
dropZone.addEventListener('drop', e => handleFile(e.dataTransfer.files[0]));
