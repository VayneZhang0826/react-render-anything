# react-render-anything

一个 React 组件，以可折叠树形结构渲染任意值 —— 轻松渲染 JSON 数据、所有 JavaScript 基本类型（字符串、数字、布尔、null、undefined、Symbol），还能渲染嵌套对象/数组、**React 元素**，并自动检测**循环引用**，非常适合调试和开发阶段的数据预览。

## 安装

```bash
npm install react-render-anything
```

### CDN / 浏览器直接引入

```html
<!-- React 18 CDN -->
<script
  crossorigin
  src="https://unpkg.com/react@18/umd/react.production.min.js"
></script>
<script
  crossorigin
  src="https://unpkg.com/react-dom@18/umd/react-dom.production.min.js"
></script>

<!-- react-render-anything UMD -->
<script src="https://unpkg.com/react-render-anything/dist/index.umd.min.js"></script>
<link
  rel="stylesheet"
  href="https://unpkg.com/react-render-anything/dist/styles.css"
/>

<script>
  const { default: RenderAnything } = window.ReactRenderAnything;

  const root = ReactDOM.createRoot(document.getElementById("root"));
  root.render(
    React.createElement(RenderAnything, {
      value: { hello: "world", num: 42, items: [1, 2, 3] },
    }),
  );
</script>
```

## 使用

```tsx
import RenderAnything from "react-render-anything";
// 引入默认样式（可选，也可自己写）
import "react-render-anything/styles.css";

// 包含 React 元素和循环引用的示例数据
const user = { name: "admin" };
user.self = user; // 循环引用

const data = {
  str: "字符串",
  num: 123,
  bool: false,
  none: null,
  undef: undefined,
  sym: Symbol("foo"),
  list: [1, "2", true, { k: "1", v: "2" }],
  // 函数返回 React 元素，会被原地渲染
  badge: () => <span style={{ color: "red" }}>VIP</span>,
  // 嵌套 React 元素
  element: <button onClick={() => alert("hi")}>点我</button>,
  // 循环引用 —— 渲染为可点击的 "loop" 标签
  looped: user,
};

function App() {
  return (
    <RenderAnything
      value={data}
      loopPlaceHold={<span style={{ color: "orange" }}>🔁 循环</span>}
      onLoopClick={(id) => console.log("循环引用节点 id:", id)}
    />
  );
}
```

## 渲染能力

| 值类型               | 渲染效果                                |
| -------------------- | --------------------------------------- |
| `JSON 数据`          | 可折叠树形结构，完整展示键值对          |
| `string`             | 带引号包裹的彩色字符串                  |
| `number`             | 数字字面量                              |
| `boolean`            | `true` / `false`                        |
| `null` / `undefined` | 灰色斜体 `null` / `undefined`           |
| `Symbol`             | `Symbol(xxx)`                           |
| `Array`              | 可折叠的 `[ ... ]` 列表，支持嵌套       |
| `Object`             | 可折叠的 `{ ... }` 键值对，支持深层嵌套 |
| `Function`           | 自动调用并渲染其返回值                  |
| `ReactElement`       | 原地渲染真实 React 组件                 |
| 循环引用             | 显示为 `loop`，点击可跳转至高亮目标节点 |

## Props

| 参数          | 类型                   | 默认值     | 说明                                        |
| ------------- | ---------------------- | ---------- | ------------------------------------------- |
| value         | `unknown`              | —          | 要渲染的任意值                              |
| arrPlaceHold  | `ReactNode`            | `"Array"`  | 数组折叠时显示的占位文字                    |
| objPlaceHold  | `ReactNode`            | `"Object"` | 对象折叠时显示的占位文字                    |
| loopPlaceHold | `ReactNode`            | `"loop"`   | 循环引用时显示的内容                        |
| levelGap      | `number`               | `20`       | 嵌套层级缩进距离（px）                      |
| kvGap         | `number`               | `20`       | 键值对间距（px）                            |
| className     | `string`               | —          | 附加到根容器的类名                          |
| onLoopClick   | `(id: string) => void` | —          | 点击循环引用节点时的回调，参数为目标节点 id |

## 自定义样式

所有 HTML 元素都带有 `rra-` 前缀的语义类名，可直接在外部 CSS 覆盖。同时支持通过 CSS 自定义属性调整间距：

```css
/* 覆盖间距 */
.rra-root {
  --rra-kv-gap: 12px;
  --rra-level-gap: 16px;
}

/* 覆盖键名颜色 */
.rra-key {
  color: #0366d6;
}

/* 覆盖字符串颜色 */
.rra-value--string {
  color: #22863a;
}
```

### 完整类名表

| 类名                 | 对应元素                |
| -------------------- | ----------------------- |
| `.rra-root`          | 根容器                  |
| `.rra-toggle`        | 折叠展开点击区域        |
| `.rra-toggle-text`   | "展开"/"折叠" 文字      |
| `.rra-placeholder`   | Array / Object 占位文字 |
| `.rra-collapse-body` | 折叠内容体              |
| `.rra-bracket`       | 括号 `[` `]` `{` `}`    |
| `.rra-key`           | 键名                    |
| `.rra-colon`         | 冒号分隔符              |
| `.rra-indent`        | 嵌套缩进容器            |
| `.rra-kv-row`        | 键值对行容器            |
| `.rra-value`         | 基础值                  |
| `.rra-value--nil`    | null / undefined        |
| `.rra-value--string` | 字符串                  |
| `.rra-value--number` | 数字                    |
| `.rra-value--bool`   | 布尔值                  |
| `.rra-value--symbol` | Symbol                  |
| `.rra-loop`          | 循环引用指示            |
| `.rra--highlight`    | 高亮闪烁态              |
| `.rra-array`         | 数组容器                |
| `.rra-object`        | 对象容器                |
| `.rra-react-element` | React 元素容器          |

## 特性

- **JSON 数据可视化** —— 轻松渲染任意 JSON 数据，可折叠查看嵌套结构
- **全覆盖类型** —— 字符串、数字、布尔、null、undefined、Symbol、数组、普通对象
- **React 元素直渲** —— 遇到 `ReactElement` 时直接挂载真实 DOM；函数返回值中返回 JSX 同样生效
- **循环引用检测** —— 自动识别循环引用的对象/数组，显示为可点击的 `loop` 标签，点击后高亮目标节点
- **交互式折叠** —— 数组和对象默认折叠，点击 `展开` / `折叠` 切换视图
- **事件扩展** —— 通过 `onLoopClick` 获取循环引用目标 id，实现自定义跳转或提示
- **CSS 完全可定制** —— 所有元素带有 `rra-` 前缀语义类名，支持 CSS 自定义属性
- **TypeScript 完备** —— 完整的类型推断，导出了 `RenderAnythingProps` 等类型

## License

MIT
