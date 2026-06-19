import {
  useState,
  createContext,
  useContext,
  useRef,
  useEffect,
  Fragment,
  type ReactNode,
  type FC,
} from "react";
import { createRoot } from "react-dom/client";
import {
  isNull,
  isUndefined,
  isArray,
  isFunction,
  isSymbol,
  isBoolean,
  isString,
  isNumber,
  isObject,
  isReactElement,
} from "./utils";
import type { VayneContextValue, RenderAnythingProps } from "./types";

// ==================== Context ====================
const VayneContext = createContext<VayneContextValue>(null!);

function useVayne() {
  return useContext(VayneContext);
}

// ==================== Collapse ====================
const Collapse: FC<{ palchHold: ReactNode; children: ReactNode }> = ({
  palchHold,
  children,
}) => {
  const [open, setOpen] = useState(false);
  return (
    <Fragment>
      <span className="rra-toggle" onClick={() => setOpen((pre) => !pre)}>
        <span className="rra-toggle-text">
          {open ? "折叠" : "展开"}
        </span>
        <span className="rra-placeholder">{palchHold}</span>
      </span>
      {open && <div className="rra-collapse-body">{children}</div>}
    </Fragment>
  );
};

// ==================== RenderKV ====================
const RenderKV: FC<{ k: string | number; v: unknown }> = ({ k, v }) => (
  <Fragment>
    <span className="rra-key">{k}</span>
    <span className="rra-colon">:</span>
    <RenderValue value={v} />
  </Fragment>
);

// ==================== RenderArray ====================
const RenderArray: FC<{
  value: unknown[];
  palchHold: ReactNode;
  itemId: string;
}> = ({ value, palchHold, itemId }) => (
  <span id={itemId} className="rra-array">
    <span className="rra-bracket">&#91;</span>
    <Collapse palchHold={palchHold}>
      <div className="rra-indent">
        {value.map((v, i) => (
          <div key={i} className="rra-kv-row">
            <RenderKV k={i} v={v} />
          </div>
        ))}
      </div>
    </Collapse>
    <span className="rra-bracket">&#93;</span>
  </span>
);

// ==================== RenderObject ====================
const RenderObject: FC<{
  value: object;
  palchHold: ReactNode;
  itemId: string;
}> = ({ value, palchHold, itemId }) => {
  const entries = Object.entries(value);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (isReactElement(value) && ref.current) {
      const root = createRoot(ref.current);
      root.render(value);
      return () => root.unmount();
    }
  }, [value]);

  if (isReactElement(value)) {
    return <span ref={ref} className="rra-react-element" />;
  }

  return (
    <span id={itemId} className="rra-object">
      <span className="rra-bracket">&#123;</span>
      <Collapse palchHold={palchHold}>
        {entries.map(([k, v]) => (
          <div key={k} className="rra-kv-row">
            <div className="rra-indent">
              <RenderKV k={k} v={v} />
            </div>
          </div>
        ))}
      </Collapse>
      <span className="rra-bracket">&#125;</span>
    </span>
  );
};

// ==================== highlight helper ====================
const HIGHLIGHT_CLASS = "rra--highlight";

function highlight(id: string) {
  const el = document.getElementById(id);
  if (el) {
    el.classList.add(HIGHLIGHT_CLASS);
    setTimeout(() => el.classList.remove(HIGHLIGHT_CLASS), 300);
  }
}

// ==================== RenderValue (also exported) ====================
export const RenderValue: FC<{ value: unknown }> = ({ value }) => {
  const { arrPlaceHold = "Array", objPlaceHold = "Object", loopPlaceHold = "loop", wm, onLoopClick } = useVayne();

  switch (true) {
    case isNull(value):
    case isUndefined(value):
      return <span className="rra-value rra-value--nil">{String(value)}</span>;

    case isArray(value): {
      if (wm.has(value)) {
        return (
          <span
            className="rra-loop"
            onClick={() => {
              const id = wm.get(value)!;
              if (onLoopClick) {
                onLoopClick(id);
              } else {
                highlight(id);
              }
            }}
          >
            {loopPlaceHold}
          </span>
        );
      }
      const id = Date.now() + Math.random().toString(32);
      wm.set(value, id);
      return (
        <RenderArray
          value={value}
          palchHold={arrPlaceHold}
          itemId={id}
        />
      );
    }

    case isObject(value): {
      if (wm.has(value)) {
        return (
          <span
            className="rra-loop"
            onClick={() => {
              const id = wm.get(value)!;
              if (onLoopClick) {
                onLoopClick(id);
              } else {
                highlight(id);
              }
            }}
          >
            {loopPlaceHold}
          </span>
        );
      }
      const id = Date.now() + Math.random().toString(32);
      wm.set(value, id);
      return (
        <RenderObject
          value={value}
          palchHold={objPlaceHold}
          itemId={id}
        />
      );
    }

    case isFunction(value): {
      const _value = value();
      return <RenderValue value={_value} />;
    }

    case isBoolean(value):
      return <span className="rra-value rra-value--bool">{value.toString()}</span>;

    case isSymbol(value):
      return <span className="rra-value rra-value--symbol">{value.toString()}</span>;

    case isString(value):
      return <span className="rra-value rra-value--string">{value}</span>;

    case isNumber(value):
      return <span className="rra-value rra-value--number">{value}</span>;

    default:
      return <span className="rra-value">{value as ReactNode}</span>;
  }
};

// ==================== RenderAnything (default export) ====================
const RenderAnything: FC<RenderAnythingProps> = ({
  value,
  arrPlaceHold = "Array",
  objPlaceHold = "Object",
  loopPlaceHold = "loop",
  levelGap = 20,
  kvGap = 20,
  className,
  onLoopClick,
}) => {
  const wmRef = useRef<WeakMap<object, string> | null>(null);
  if (!wmRef.current) {
    wmRef.current = new WeakMap();
  }

  return (
    <VayneContext.Provider
      value={{
        arrPlaceHold,
        objPlaceHold,
        loopPlaceHold,
        levelGap,
        kvGap,
        wm: wmRef.current,
        onLoopClick,
      }}
    >
      <span
        className={["rra-root", className].filter(Boolean).join(" ")}
        style={{
          ["--rra-kv-gap" as string]: `${kvGap}px`,
          ["--rra-level-gap" as string]: `${levelGap}px`,
        }}
      >
        <RenderValue value={value} />
      </span>
    </VayneContext.Provider>
  );
};

export default RenderAnything;

