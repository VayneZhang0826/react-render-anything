import resolve from "@rollup/plugin-node-resolve";
import babel from "@rollup/plugin-babel";
import postcss from "rollup-plugin-postcss";
import terser from "@rollup/plugin-terser";

const sharedPlugins = [
  postcss({
    extract: "styles.css",
    minimize: true,
  }),
];

function makeBabelPlugin({ runtime }) {
  return babel({
    babelHelpers: "bundled",
    extensions: [".ts", ".tsx"],
    presets: [
      "@babel/preset-env",
      ["@babel/preset-react", { runtime }],
      "@babel/preset-typescript",
    ],
  });
}

// ==================== CJS + ESM（external react，automatic JSX runtime）====================
const standardConfig = {
  input: "src/index.ts",
  external: [/^react/, /^react-dom/],
  plugins: [
    resolve({
      extensions: [".ts", ".tsx", ".css"],
    }),
    ...sharedPlugins,
    makeBabelPlugin({ runtime: "automatic" }),
  ],
  output: [
    {
      file: "dist/index.js",
      format: "cjs",
      sourcemap: true,
      exports: "named",
    },
    {
      file: "dist/index.es.js",
      format: "es",
      sourcemap: true,
      exports: "named",
    },
    {
      file: "dist/index.min.js",
      format: "cjs",
      exports: "named",
      plugins: [terser()],
    },
    {
      file: "dist/index.es.min.js",
      format: "es",
      exports: "named",
      plugins: [terser()],
    },
  ],
};

// ==================== UMD（classic JSX runtime，external → window.React）====================
const umdConfig = {
  input: "src/index.ts",
  external: ["react", "react-dom", "react-dom/client"],
  plugins: [
    resolve({
      extensions: [".ts", ".tsx", ".css"],
    }),
    ...sharedPlugins,
    // UMD 用 classic runtime → React.createElement，无需 react/jsx-runtime
    makeBabelPlugin({ runtime: "classic" }),
  ],
  output: [
    {
      file: "dist/index.umd.js",
      format: "umd",
      name: "ReactRenderAnything",
      exports: "named",
      globals: {
        react: "React",
        "react-dom": "ReactDOM",
        "react-dom/client": "ReactDOM",
      },
    },
    {
      file: "dist/index.umd.min.js",
      format: "umd",
      name: "ReactRenderAnything",
      exports: "named",
      globals: {
        react: "React",
        "react-dom": "ReactDOM",
        "react-dom/client": "ReactDOM",
      },
      plugins: [terser()],
    },
  ],
};

export default [standardConfig, umdConfig];
