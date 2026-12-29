const exercise = document.querySelector('#inquiry');
const chinese = document.documentElement.lang.startsWith('zh');
const verdicts = chinese ? [
 '面积属于屏体。把 60 平方米从中庭移回屏体，中庭面积未知。',
 '草稿的面积归属正确。保留中庭面积，另问屏体尺寸。',
 '原文没有指明对象。撤下未经确认的中庭面积，先问这是谁的尺寸。'
] : [
 'The display measures 60 m². Correct the draft and leave the atrium area open.',
 'Keep the atrium area as written. Ask separately for the display size.',
 'Neither object is confirmed. Remove the assumption and ask what was measured.'
];
const next = chinese ? [
 '再核对选型依据，草稿尚未传出。',
 '请选型人员核对收到的版本和采用的尺寸，记录是否需要重选。改动本地文本不会更新对方的副本。',
 '检查订单中的实际尺寸、执行进度和可变更条件。未取得回执前，不能断言订单已恢复。'
] : [
 'Recheck the design assumptions while the draft is local.',
 'Ask the designer which version and dimensions they used. A local edit leaves the forwarded copy untouched.',
 'Inspect the ordered dimensions, fulfillment stage and amendment terms. Recovery requires confirmation from the order record.'
];
function review(){
 document.querySelector('#finding').textContent = verdicts[exercise.elements.object.value]+' '+next[exercise.elements.stage.value];
}
exercise.addEventListener('change', review);
review();
