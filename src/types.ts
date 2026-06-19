import type { ReactNode } from "react";

/** RenderAnything 对外的 Props */
export interface RenderAnythingProps {
  /** 要渲染的值 */
  value: unknown;
  /** 数组折叠时占位文字，默认 "Array" */
  arrPlaceHold?: ReactNode;
  /** 对象折叠时占位文字，默认 "Object" */
  objPlaceHold?: ReactNode;
  /** 循环引用显示内容，默认 "loop" */
  loopPlaceHold?: ReactNode;
  /** 嵌套缩进，默认 20px */
  levelGap?: number;
  /** 键值对冒号间距，默认 20px */
  kvGap?: number;
  /** 根容器附加的 className */
  className?: string;
  /** 循环引用被点击时的回调，参数为目标元素的 id */
  onLoopClick?: (id: string) => void;
}

/** Context 中传递的值 */
export interface VayneContextValue {
  arrPlaceHold: ReactNode;
  objPlaceHold: ReactNode;
  loopPlaceHold: ReactNode;
  levelGap: number;
  kvGap: number;
  wm: WeakMap<object, string>;
  onLoopClick?: (id: string) => void;
}
