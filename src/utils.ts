import type { ReactElement } from "react";

export const isNull = (v: unknown): v is null => v === null;
export const isUndefined = (v: unknown): v is undefined => v === void 0;
export const isArray = (v: unknown): v is unknown[] => Array.isArray(v);
export const isFunction = (v: unknown): v is (...args: unknown[]) => unknown =>
  typeof v === "function";
export const isSymbol = (v: unknown): v is symbol => typeof v === "symbol";
export const isBoolean = (v: unknown): v is boolean => typeof v === "boolean";
export const isString = (v: unknown): v is string => typeof v === "string";
export const isNumber = (v: unknown): v is number => typeof v === "number";
export const isObject = (v: unknown): v is Record<string, unknown> =>
  Object.prototype.toString.call(v) === "[object Object]";
export const isReactElement = (v: unknown): v is ReactElement =>
  Symbol.for("react.element") === (v as { $$typeof?: symbol })?.$$typeof;
