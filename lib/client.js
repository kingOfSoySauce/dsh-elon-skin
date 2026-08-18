window.__ModuleLoader__.load({id:"dsh-client-musk-intensity-skin",factory:(require)=>{var module={exports:{}};var exports=module.exports;
"use strict";
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/client/index.tsx
var index_exports = {};
__export(index_exports, {
  apply: () => apply,
  inject: () => inject
});
module.exports = __toCommonJS(index_exports);
var import_react = require("react");

// src/client/skin.css
var skin_default = `.musk-skin-backdrop {
  position: fixed;
  z-index: 0;
  inset: 0;
  overflow: hidden;
  pointer-events: none;
  background: var(--musk-page, transparent);
  opacity: 0;
  transition: opacity 220ms ease, background-color 180ms linear;
}

body[data-musk-skin="on"] .musk-skin-backdrop {
  opacity: 1;
}

.musk-skin-backdrop video,
.musk-skin-backdrop img {
  position: absolute;
  top: 50%;
  right: 0;
  display: block;
  width: min(42vw, 720px);
  height: 100vh;
  object-fit: cover;
  object-position: 50% 42%;
  opacity: var(--musk-portrait-opacity, 0.45);
  transform: translateY(-50%);
  filter: none;
  mask-image: linear-gradient(90deg, transparent 0%, rgb(0 0 0 / 20%) 10%, black 30%, black 100%);
  transition: filter 180ms linear;
}

.musk-skin-backdrop img {
  display: none;
}

.musk-skin-backdrop[data-media="sequence"] video,
.musk-skin-backdrop[data-media="sequence"] .musk-skin-poster {
  display: none;
}

.musk-skin-backdrop[data-media="sequence"] .musk-skin-sequence-frame {
  display: block;
  opacity: var(--musk-portrait-opacity, 0.82);
}

.musk-skin-backdrop[data-media="video"] .musk-skin-sequence-frame,
.musk-skin-backdrop[data-media="video"] .musk-skin-poster {
  display: none;
}

.musk-skin-backdrop[data-media="poster"] video,
.musk-skin-backdrop[data-media="poster"] .musk-skin-sequence-frame {
  display: none;
}

.musk-skin-backdrop[data-media="poster"] .musk-skin-poster {
  display: block;
}

.musk-skin-backdrop[data-media="color"] video,
.musk-skin-backdrop[data-media="color"] img {
  display: none;
}

.musk-skin-backdrop::after {
  position: absolute;
  inset: 0;
  content: "";
  background: linear-gradient(90deg, var(--musk-page, transparent) 0 28%, transparent 57% 100%);
}

body[data-musk-skin="on"] {
  --dsw-alias-bg-base: var(--musk-bg-base) !important;
  --dsw-alias-bg-layer-1: var(--musk-layer-1) !important;
  --dsw-alias-bg-layer-2: var(--musk-layer-2) !important;
  --dsw-alias-bg-layer-3: var(--musk-layer-3) !important;
  --dsw-specific-sidebar-fill: var(--musk-sidebar) !important;
  --dsw-alias-label-primary: var(--musk-ink) !important;
  --dsw-alias-label-primary-dimmed: var(--musk-ink) !important;
  --dsw-alias-label-secondary: var(--musk-secondary) !important;
  --dsw-alias-label-tertiary: var(--musk-tertiary) !important;
  --dsw-alias-label-caption: var(--musk-tertiary) !important;
  --dsw-alias-border-l1: var(--musk-border) !important;
  --dsw-alias-border-l2-darkmode-thin: var(--musk-border) !important;
  --dsw-alias-border-l2: var(--musk-border) !important;
  --dsw-alias-border-l3: var(--musk-border) !important;
  --dsw-alias-button-primary-fill: var(--musk-accent) !important;
  --dsw-alias-button-primary-hover: var(--musk-accent-hover) !important;
  --dsw-alias-button-info-fill: var(--musk-accent) !important;
  --dsw-alias-button-info-hover: var(--musk-accent-hover) !important;
  --dsw-alias-state-business-primary: var(--musk-accent) !important;
  --dsw-alias-interactive-bg-hover: var(--musk-hover) !important;
  --dsw-alias-interactive-bg-active: var(--musk-hover) !important;
  --dsw-alias-button-elevated-fill: var(--musk-layer-1) !important;
  --dsw-alias-button-floating-fill: var(--musk-layer-2) !important;
  --dsw-alias-button-floating-hover: var(--musk-layer-3) !important;
  --dsw-alias-interactive-bg-hover-solid: var(--musk-layer-2) !important;
  --dsw-specific-bubble: var(--musk-layer-2) !important;
  --dsw-specific-input-major: var(--musk-layer-1) !important;
  --dsw-specific-menu: var(--musk-layer-3) !important;
  --dsw-specific-selector: var(--musk-layer-2) !important;
  --dsw-alias-markdown-citation: var(--musk-layer-2) !important;
  --dsw-alias-markdown-code-block-banner: var(--musk-layer-1) !important;
  --dsw-alias-markdown-code-block: var(--musk-layer-1) !important;
  --dsw-alias-markdown-code-segment-selected: var(--musk-layer-2) !important;
  --dsw-alias-markdown-code-segment-unselected: var(--musk-layer-1) !important;
  --dsw-alias-markdown-inline-code: var(--musk-layer-2) !important;
  --dsw-alias-markdown-placeholder: var(--musk-layer-1) !important;
  --dsw-alias-markdown-tag: var(--musk-layer-2) !important;
  background: var(--musk-page) !important;
}

body[data-musk-skin="on"]:is(
  [data-musk-stage="0"],
  [data-musk-stage="1"],
  [data-musk-stage="2"],
  [data-musk-stage="3"]
) {
  --dsw-alias-brand-primary-new-colorprimary-new-color: rgb(65 118 230) !important;
  --dsw-alias-brand-primary: rgb(15 17 21) !important;
  --dsw-alias-brand-text: rgb(15 17 21) !important;
  --dsw-alias-button-primary-fill: rgb(15 17 21) !important;
  --dsw-alias-button-primary-hover: rgb(53 54 56) !important;
  --dsw-alias-button-info-fill: rgb(65 118 230) !important;
  --dsw-alias-button-info-hover: rgb(103 158 254) !important;
  --dsw-alias-state-business-primary: rgb(65 118 230) !important;
  --dsw-alias-label-primary-inverted: rgb(249 250 251) !important;
  --dsw-alias-button-elevated-fill: rgb(255 255 255) !important;
  --dsw-alias-button-floating-fill: rgb(255 255 255) !important;
  --dsw-alias-button-floating-hover: rgb(241 243 245) !important;
  --dsw-alias-interactive-bg-hover-solid: rgb(241 243 245) !important;
  --dsw-specific-bubble: rgb(237 243 254) !important;
  --dsw-specific-input-major: rgb(255 255 255) !important;
  --dsw-specific-menu: rgb(255 255 255) !important;
  --dsw-specific-selector: rgb(245 246 247) !important;
}

body[data-musk-skin="on"][data-musk-stage="5"] {
  --dsw-alias-brand-primary-new-colorprimary-new-color: __SKIN_ACCENT__ !important;
  --dsw-alias-brand-primary: __SKIN_ACCENT__ !important;
  --dsw-alias-brand-text: __SKIN_ACCENT_HIGHLIGHT__ !important;
  --dsw-alias-button-info-fill: __SKIN_ACCENT__ !important;
  --dsw-alias-button-info-hover: __SKIN_ACCENT_HIGHLIGHT__ !important;
  --dsw-alias-state-business-primary: __SKIN_ACCENT__ !important;
  --dsw-alias-bg-module-platform: var(--musk-layer-3) !important;
  --dsw-specific-sidebar-nav-item-active: var(--musk-layer-3) !important;
  --dsw-specific-sidebar-nav-item-hover: var(--musk-hover) !important;
}

/* The low-intensity skin is light by default, but it must not turn a dark
   Harness document into a light surface. Keep the skin's portrait progression
   while switching the shared UI layers back to a readable charcoal palette. */
body[data-musk-skin="on"][data-ds-dark-theme]:is(
  [data-musk-stage="0"],
  [data-musk-stage="1"],
  [data-musk-stage="2"],
  [data-musk-stage="3"]
) {
  --musk-page: rgb(17 17 17) !important;
  --musk-bg-base: rgb(17 17 17 / 42%) !important;
  --musk-layer-1: rgb(30 27 25 / 94%) !important;
  --musk-layer-2: rgb(41 35 30 / 96%) !important;
  --musk-layer-3: rgb(41 35 30 / 99%) !important;
  --musk-sidebar: rgb(23 20 18 / 96%) !important;
  --musk-ink: rgb(244 241 232) !important;
  --musk-secondary: rgb(184 180 169) !important;
  --musk-tertiary: rgb(137 134 126) !important;
  --musk-border: rgb(244 241 232 / 15%) !important;
  --musk-hover: rgb(244 241 232 / 9%) !important;
  --dsw-alias-brand-primary: var(--musk-accent) !important;
  --dsw-alias-brand-text: var(--musk-accent) !important;
  --dsw-alias-button-primary-fill: var(--musk-accent) !important;
  --dsw-alias-button-primary-hover: var(--musk-accent-hover) !important;
  --dsw-alias-button-info-fill: var(--musk-accent) !important;
  --dsw-alias-button-info-hover: var(--musk-accent-hover) !important;
  --dsw-alias-state-business-primary: var(--musk-accent) !important;
  --dsw-alias-button-elevated-fill: var(--musk-layer-1) !important;
  --dsw-alias-button-floating-fill: var(--musk-layer-2) !important;
  --dsw-alias-button-floating-hover: var(--musk-layer-3) !important;
  --dsw-alias-interactive-bg-hover-solid: var(--musk-layer-2) !important;
  --dsw-specific-bubble: var(--musk-layer-2) !important;
  --dsw-specific-input-major: var(--musk-layer-1) !important;
  --dsw-specific-menu: var(--musk-layer-3) !important;
  --dsw-specific-selector: var(--musk-layer-2) !important;
  background: var(--musk-page) !important;
}

body[data-musk-skin="on"][data-ds-dark-theme]:is(
  [data-musk-stage="0"],
  [data-musk-stage="1"],
  [data-musk-stage="2"],
  [data-musk-stage="3"]
) .musk-skin-backdrop {
  background: var(--musk-page) !important;
}

body[data-musk-skin="on"][data-ds-dark-theme]:is(
  [data-musk-stage="0"],
  [data-musk-stage="1"],
  [data-musk-stage="2"],
  [data-musk-stage="3"]
) .musk-skin-backdrop::after {
  background: linear-gradient(90deg, var(--musk-page) 0 28%, transparent 57% 100%);
}

/* The host renders the running-turn label as a clipped blue text gradient.
   Retarget only that gradient's color tokens in the custom dark skin; keep
   the host's text clipping and shimmer behavior, and leave light mode alone. */
body[data-musk-skin="on"][data-musk-stage="5"] [class*="_turnStatus"] {
  --dsw-static-deepseek-500: __SKIN_ACCENT__ !important;
  --dsw-static-deepseek-200: __SKIN_ACCENT_HIGHLIGHT__ !important;
}

body[data-musk-skin="on"][data-musk-stage="5"] [class*="_turnStatusClock"] {
  color: __SKIN_ACCENT__ !important;
  -webkit-text-fill-color: __SKIN_ACCENT__ !important;
}

/* Preserve the wordmark badge contrast in the low-intensity shell. */
body[data-musk-skin="on"]:is(
  [data-musk-stage="0"],
  [data-musk-stage="1"],
  [data-musk-stage="2"],
  [data-musk-stage="3"]
) button[aria-label="\u65B0\u5EFA\u4F1A\u8BDD"] svg[viewBox="0 0 182 24"] > rect[width="52"] {
  fill: rgb(15 17 21) !important;
}

body[data-musk-skin="on"]:is(
  [data-musk-stage="0"],
  [data-musk-stage="1"],
  [data-musk-stage="2"],
  [data-musk-stage="3"]
) button[aria-label="\u65B0\u5EFA\u4F1A\u8BDD"] svg[viewBox="0 0 182 24"] > g[clip-path*="badge"] path {
  fill: rgb(249 250 251) !important;
}

body[data-musk-skin="on"][data-musk-stage="5"] button[aria-label="\u65B0\u5EFA\u4F1A\u8BDD"] svg[viewBox="0 0 182 24"] > rect[width="52"] {
  fill: __SKIN_ACCENT__ !important;
}

body[data-musk-skin="on"][data-musk-stage="5"] button[aria-label="\u65B0\u5EFA\u4F1A\u8BDD"] svg[viewBox="0 0 182 24"] > g[clip-path*="badge"] path {
  fill: #171816 !important;
}

body[data-musk-skin="on"][data-musk-stage="5"] [aria-label^="\u9009\u62E9\u6A21\u578B"] > span:nth-of-type(2) {
  color: __SKIN_ACCENT_HIGHLIGHT__ !important;
}

body[data-musk-skin="on"][data-musk-stage="5"] [class*="heroGlow"] ellipse {
  fill: __SKIN_ACCENT__ !important;
  fill-opacity: 0.16 !important;
}

body[data-musk-skin="on"][data-musk-stage="5"] span[class*="_previewBadge"] {
  color: #171816 !important;
  background: __SKIN_ACCENT__ !important;
}

body[data-musk-skin="on"][data-musk-stage="5"] button[aria-label="\u53D1\u9001\u6D88\u606F"] {
  color: #171816 !important;
}

body[data-musk-skin="on"][data-musk-stage="5"] button[aria-label="\u53D1\u9001\u6D88\u606F"]:disabled {
  opacity: 0.62;
}

body[data-musk-skin="on"]:is(
  [data-musk-stage="0"],
  [data-musk-stage="1"],
  [data-musk-stage="2"],
  [data-musk-stage="3"]
) button[aria-label="\u53D1\u9001\u6D88\u606F"] {
  color: #fff !important;
}

body[data-musk-skin="on"]:is(
  [data-musk-stage="0"],
  [data-musk-stage="1"],
  [data-musk-stage="2"],
  [data-musk-stage="3"]
) button[aria-label="\u53D1\u9001\u6D88\u606F"]:disabled {
  color: rgb(255 255 255 / 92%) !important;
  background: rgb(65 118 230 / 42%) !important;
  opacity: 1;
}

body[data-musk-skin="on"] > #root {
  position: relative;
  z-index: 1;
  background: transparent !important;
}

body[data-musk-skin="on"] button,
body[data-musk-skin="on"] input,
body[data-musk-skin="on"] textarea {
  transition: color 160ms linear, background-color 160ms linear, border-color 160ms linear;
}

/* The composer card has a native theme-mode fill, so keep its surface and
   readable ink aligned with the active Musk palette. */
body[data-musk-skin="on"]:is(
  [data-musk-stage="0"],
  [data-musk-stage="1"],
  [data-musk-stage="2"],
  [data-musk-stage="3"]
) [data-composer-card="true"] {
  border-color: var(--musk-border) !important;
  color: var(--musk-ink) !important;
  background: var(--musk-layer-1) !important;
  box-shadow: 0 8px 28px rgb(20 22 20 / 8%);
}

body[data-musk-skin="on"]:is(
  [data-musk-stage="0"],
  [data-musk-stage="1"],
  [data-musk-stage="2"],
  [data-musk-stage="3"]
) [data-composer-card="true"] :is(textarea, button, [data-input-mirror="true"]) {
  color: var(--musk-ink) !important;
  caret-color: var(--musk-accent) !important;
}

body[data-musk-skin="on"]:is(
  [data-musk-stage="0"],
  [data-musk-stage="1"],
  [data-musk-stage="2"],
  [data-musk-stage="3"]
) [data-composer-card="true"] textarea::placeholder {
  color: var(--musk-tertiary) !important;
  opacity: 1;
}

.musk-effort-control {
  --musk-control-accent: var(--dsw-alias-brand-primary-new-colorprimary-new-color, #4176e6);
  --musk-control-rail: var(--dsw-alias-border-l3, rgb(0 0 0 / 16%));
  position: relative;
  display: flex;
  width: 124px;
  height: 28px;
  align-items: center;
  margin: 0 3px;
  overflow: visible;
}

body[data-musk-skin="on"] .musk-effort-control {
  --musk-control-accent: var(--musk-secondary);
  --musk-control-rail: color-mix(in srgb, var(--musk-secondary) 28%, transparent);
}

.musk-effort-control__ticks {
  position: absolute;
  z-index: 0;
  inset: 0 10px;
  pointer-events: none;
}

.musk-effort-control__ticks::before {
  position: absolute;
  top: 50%;
  right: 0;
  left: 0;
  height: 1px;
  content: "";
  background: var(--musk-control-rail);
  transform: translateY(-50%);
}

.musk-effort-control__tooltip {
  position: absolute;
  z-index: 4;
  bottom: calc(100% + 7px);
  left: calc(10px + (100% - 20px) * var(--musk-slider-ratio));
  min-width: max-content;
  padding: 5px 8px;
  border: 1px solid var(--musk-border, rgb(0 0 0 / 12%));
  border-radius: 7px;
  color: var(--musk-ink, #171816);
  background: var(--musk-layer-1, #fff);
  box-shadow: 0 5px 16px rgb(0 0 0 / 16%);
  font-size: 11px;
  font-weight: 600;
  line-height: 16px;
  letter-spacing: 0.01em;
  pointer-events: none;
  transform: translateX(-50%);
  white-space: nowrap;
}

.musk-effort-control__tooltip::after {
  position: absolute;
  top: 100%;
  left: 50%;
  width: 7px;
  height: 7px;
  content: "";
  background: inherit;
  transform: translate(-50%, -4px) rotate(45deg);
}

.musk-effort-control__tick {
  position: absolute;
  top: 50%;
  width: 1px;
  height: 7px;
  background: var(--musk-control-accent);
  opacity: 0.42;
  transform: translate(-50%, -50%);
}

.musk-effort-control__range {
  position: relative;
  z-index: 1;
  width: calc(100% - 7px);
  height: 28px;
  margin: 0 3.5px;
  cursor: ew-resize;
  appearance: none;
  background: transparent;
  touch-action: pan-y;
}

.musk-effort-control__range:disabled {
  cursor: progress;
  opacity: 0.58;
}

.musk-effort-control__range::-webkit-slider-runnable-track {
  height: 1px;
  border-radius: 1px;
  background: transparent;
}

.musk-effort-control__range::-webkit-slider-thumb {
  width: 13px;
  height: 13px;
  margin-top: -6px;
  border: 1.5px solid color-mix(in srgb, var(--musk-control-accent) 72%, transparent);
  border-radius: 50%;
  appearance: none;
  background: radial-gradient(circle, var(--musk-control-accent) 0 2px, color-mix(in srgb, var(--musk-control-accent) 22%, var(--dsw-alias-bg-layer-1, #fff)) 2.5px);
  box-shadow: 0 1px 4px rgb(0 0 0 / 14%);
}

body[data-musk-skin="on"] .musk-effort-control__range::-webkit-slider-thumb {
  width: 13px;
  height: 13px;
  margin-top: -6px;
  border-color: color-mix(in srgb, var(--musk-control-accent) 72%, transparent);
  background: radial-gradient(circle, var(--musk-control-accent) 0 2px, color-mix(in srgb, var(--musk-control-accent) 22%, var(--musk-layer-1)) 2.5px);
}

.musk-effort-control__range::-moz-range-track {
  height: 1px;
  background: transparent;
}

.musk-effort-control__range::-moz-range-progress {
  height: 1px;
  background: transparent;
}

.musk-effort-control__range::-moz-range-thumb {
  width: 11px;
  height: 11px;
  border: 1.5px solid color-mix(in srgb, var(--musk-control-accent) 72%, transparent);
  border-radius: 50%;
  background: color-mix(in srgb, var(--musk-control-accent) 24%, var(--dsw-alias-bg-layer-1, #fff));
}

.musk-effort-control__range:focus-visible {
  outline: none;
}

.musk-effort-control[data-state="error"] {
  --musk-control-accent: var(--dsw-alias-state-error-primary, #e43c3c);
}

.musk-appearance-choice {
  box-sizing: border-box;
  border: 1px solid var(--dsw-alias-border-l2);
  flex: 180px;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 4px;
  padding: 20px 32px;
  border-radius: 16px;
  font: inherit;
  color: var(--dsw-alias-label-primary);
  cursor: pointer;
  background: transparent;
  font-size: 14px;
  line-height: 22px;
  display: flex;
}

[class*="_8HJdBW_cubeRow"]:has(.musk-appearance-choice) {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
}

.musk-appearance-choice:hover:not([aria-pressed="true"]) {
  background: var(--dsw-alias-interactive-bg-hover);
}

.musk-appearance-choice[aria-pressed="true"] {
  border-color: var(--dsw-static-neutral-bluish-400);
  background: var(--dsw-alias-bg-module-platform);
}

.musk-appearance-choice__icon {
  display: block;
  flex: 0 0 16px;
  width: 16px;
  height: 16px;
  color: currentColor;
  font-size: 16px;
  line-height: 16px;
}

.musk-appearance-choice__label {
  display: block;
}

/* Keep the host's three theme cubes untouched. These rules only style the
   fourth button that is appended to the host cube row. */
.musk-appearance-choice:disabled {
  cursor: progress;
  opacity: 0.7;
}

.musk-appearance-binding {
  box-sizing: border-box;
  display: flex;
  width: 100%;
  min-height: 28px;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: 4px 0 0;
  color: var(--dsw-alias-label-primary);
  font: inherit;
  font-size: 14px;
  line-height: 22px;
  cursor: pointer;
}

.musk-appearance-binding__label {
  display: block;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.musk-appearance-binding__copy {
  display: flex;
  min-width: 0;
  flex-direction: column;
  gap: 1px;
}

.musk-appearance-binding__description {
  display: block;
  overflow: hidden;
  color: var(--dsw-alias-label-secondary);
  font-size: 12px;
  line-height: 18px;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.musk-appearance-binding__input {
  position: relative;
  flex: 0 0 36px;
  width: 36px;
  height: 20px;
  margin: 0;
  border: 1px solid var(--dsw-alias-border-l2);
  border-radius: 999px;
  outline: none;
  cursor: pointer;
  appearance: none;
  background: var(--dsw-alias-interactive-bg-hover, var(--dsw-alias-bg-module-platform));
}

.musk-appearance-binding__input::before {
  position: absolute;
  top: 2px;
  left: 2px;
  width: 14px;
  height: 14px;
  border-radius: 50%;
  content: "";
  background: var(--dsw-alias-label-primary);
  box-shadow: 0 1px 3px rgb(0 0 0 / 18%);
  transition: transform 160ms ease, background-color 160ms ease;
}

.musk-appearance-binding__input:checked {
  border-color: var(--dsw-static-neutral-bluish-400);
  background: var(--dsw-static-neutral-bluish-400);
}

.musk-appearance-binding__input:checked::before {
  background: var(--dsw-alias-bg-layer-1, #fff);
  transform: translateX(16px);
}

.musk-appearance-binding__input:focus-visible {
  box-shadow: 0 0 0 2px var(--dsw-alias-interactive-bg-hover);
}

.musk-appearance-binding__input:disabled {
  cursor: progress;
  opacity: 0.7;
}

@media (max-width: 760px) {
  .musk-effort-control {
    width: 92px;
  }

  .musk-skin-backdrop video,
  .musk-skin-backdrop img {
    right: -18vw;
    width: 92vw;
    opacity: calc(var(--musk-portrait-opacity, 0.45) * 0.72);
  }

}

@media (prefers-reduced-motion: reduce) {
  .musk-skin-backdrop,
  .musk-skin-backdrop video,
  .musk-skin-backdrop img,
  body[data-musk-skin="on"] button,
  body[data-musk-skin="on"] input,
  body[data-musk-skin="on"] textarea {
    transition: none;
  }
}
`;

// src/client/theme-config.ts
var SKIN_THEME = {
  accentRgb: [196, 54, 42],
  accent: "#c4362a",
  accentHighlight: "#ff8a78"
};
var CSS_REPLACEMENTS = [
  ["__SKIN_ACCENT__", SKIN_THEME.accent],
  ["__SKIN_ACCENT_HIGHLIGHT__", SKIN_THEME.accentHighlight]
];
function resolveSkinStyles(template) {
  return CSS_REPLACEMENTS.reduce(
    (result, [placeholder, value]) => result.replaceAll(placeholder, value),
    template
  );
}

// src/client/logic.ts
var PREVIEW_MAX_FRAME = 240;
var MAX_LEVEL = 30;
var MUSK_RANKS = ["\u57C3\u9686\u9171", "\u9A6C\u4E00\u9F99", "\u7845\u8C37\u94A2\u94C1\u4FA0", "\u9A6C\u5723", "\u9A6C\u7956"];
var MUSK_RANK_STARTS = [0, 6, 12, 21, 30];
var STOPS = [
  { at: 0, page: [232, 233, 229], surface: [248, 248, 245], surface2: [238, 239, 235], ink: [23, 24, 22], secondary: [112, 116, 111], accent: [181, 43, 36], portraitOpacity: 0.92 },
  { at: 6, page: [211, 211, 206], surface: [239, 239, 234], surface2: [224, 224, 218], ink: [26, 26, 24], secondary: [101, 101, 96], accent: [181, 43, 36], portraitOpacity: 0.93 },
  { at: 12, page: [171, 168, 162], surface: [211, 208, 201], surface2: [190, 186, 179], ink: [27, 26, 24], secondary: [83, 79, 74], accent: [166, 54, 42], portraitOpacity: 0.94 },
  { at: 18, page: [117, 112, 106], surface: [154, 148, 140], surface2: [128, 122, 115], ink: [24, 22, 20], secondary: [65, 61, 56], accent: [154, 56, 42], portraitOpacity: 0.94 },
  { at: 24, page: [43, 39, 37], surface: [48, 43, 40], surface2: [58, 51, 46], ink: [244, 241, 232], secondary: [184, 180, 169], accent: [181, 92, 54], portraitOpacity: 0.94 },
  { at: 30, page: [17, 17, 17], surface: [30, 27, 25], surface2: [41, 35, 30], ink: [244, 241, 232], secondary: [184, 180, 169], accent: SKIN_THEME.accentRgb, portraitOpacity: 0.94 }
];
function clampFrame(value) {
  if (!Number.isFinite(value)) return 0;
  return Math.min(PREVIEW_MAX_FRAME, Math.max(0, Math.round(value)));
}
function frameForEffort(index, count) {
  if (count <= 1 || !Number.isFinite(index)) return 0;
  const safe = Math.min(count - 1, Math.max(0, Math.round(index)));
  return Math.round(safe / (count - 1) * PREVIEW_MAX_FRAME);
}
function nearestEffortIndex(frame, efforts) {
  if (efforts.length === 0) return -1;
  const safe = clampFrame(frame);
  let best = 0;
  let distance = Math.abs(safe - frameForEffort(0, efforts.length));
  for (let index = 1; index < efforts.length; index += 1) {
    const next = Math.abs(safe - frameForEffort(index, efforts.length));
    if (next < distance) {
      best = index;
      distance = next;
    }
  }
  return best;
}
function selectedEffortIndex(efforts, selectedId, defaultId) {
  const id = selectedId ?? defaultId;
  return id === void 0 ? -1 : efforts.findIndex((effort) => effort.id === id);
}
function portraitBlendForLevel(level, anchors) {
  if (anchors.length === 0) return { lowerIndex: -1, upperIndex: -1, mix: 0 };
  const safeLevel = Number.isFinite(level) ? Math.min(anchors[anchors.length - 1], Math.max(anchors[0], level)) : anchors[0];
  let upperIndex = anchors.findIndex((anchor) => anchor >= safeLevel);
  if (upperIndex < 0) upperIndex = anchors.length - 1;
  const lowerIndex = Math.max(0, upperIndex - (anchors[upperIndex] > safeLevel ? 1 : 0));
  const span = anchors[upperIndex] - anchors[lowerIndex];
  return {
    lowerIndex,
    upperIndex,
    mix: span === 0 ? 0 : (safeLevel - anchors[lowerIndex]) / span
  };
}
function muskRankForFrame(rawFrame) {
  const level = clampFrame(rawFrame) / PREVIEW_MAX_FRAME * MAX_LEVEL;
  let index = 0;
  for (let candidate = 1; candidate < MUSK_RANK_STARTS.length; candidate += 1) {
    if (level >= MUSK_RANK_STARTS[candidate]) index = candidate;
  }
  return MUSK_RANKS[Math.min(MUSK_RANKS.length - 1, Math.max(0, index))];
}
function indicatorLabel(rawFrame, efforts) {
  const effort = efforts[nearestEffortIndex(rawFrame, efforts)];
  return effort === void 0 ? muskRankForFrame(rawFrame) : `${muskRankForFrame(rawFrame)} \xB7 ${effort.name}`;
}
function lerp(a, b, amount) {
  return a + (b - a) * amount;
}
function mix(a, b, amount) {
  return [
    Math.round(lerp(a[0], b[0], amount)),
    Math.round(lerp(a[1], b[1], amount)),
    Math.round(lerp(a[2], b[2], amount))
  ];
}
function rgb(value, alpha = 1) {
  return alpha === 1 ? `rgb(${value[0]} ${value[1]} ${value[2]})` : `rgb(${value[0]} ${value[1]} ${value[2]} / ${alpha})`;
}
function paletteForFrame(rawFrame) {
  const frame = clampFrame(rawFrame);
  const level = frame / PREVIEW_MAX_FRAME * MAX_LEVEL;
  const portraitStage = Math.min(5, Math.floor(level / 6));
  const portraitFrom = STOPS[portraitStage];
  const portraitTo = STOPS[Math.min(5, portraitStage + 1)];
  const portraitAmount = portraitFrom === portraitTo ? 0 : (level - portraitFrom.at) / (portraitTo.at - portraitFrom.at);
  const dark = level >= 24;
  const stage = dark ? 5 : 0;
  const ui = dark ? STOPS[5] : STOPS[0];
  const page = ui.page;
  const surface = ui.surface;
  const surface2 = ui.surface2;
  const sidebar = mix(page, surface2, 0.25);
  const ink = ui.ink;
  const secondary = ui.secondary;
  const accent = dark ? SKIN_THEME.accentRgb : [65, 118, 230];
  const accentHover = mix(accent, ink, 0.13);
  return {
    level,
    stage,
    strength: level / MAX_LEVEL,
    page: rgb(page),
    // Keep the shell readable while allowing the right-side portrait to remain
    // visibly present. Dense controls use the opaque layer tokens below.
    base: rgb(page, dark ? 0.42 : 0.28),
    layer1: rgb(surface, 0.94),
    layer2: rgb(surface2, 0.96),
    layer3: rgb(surface2, 0.99),
    sidebar: rgb(sidebar, 0.96),
    ink: rgb(ink),
    secondary: rgb(secondary),
    tertiary: rgb(mix(secondary, page, 0.28)),
    border: rgb(ink, dark ? 0.15 : 0.12),
    accent: rgb(accent),
    accentHover: rgb(accentHover),
    hover: rgb(ink, dark ? 0.09 : 0.07),
    portraitOpacity: String(lerp(
      portraitFrom.portraitOpacity,
      portraitTo.portraitOpacity,
      portraitAmount
    ))
  };
}

// src/client/index.tsx
var import_jsx_runtime = require("react/jsx-runtime");
var PACKAGE_ID = "dsh-client-musk-intensity-skin";
var LOCALE_NAMESPACE = "musk.skin";
var ASSET_PREFIX = `/plugins/${PACKAGE_ID}/assets`;
var PREFERENCE_KEY = "dsh-musk-intensity-skin.enabled";
var BIND_EFFORT_KEY = "dsh-musk-intensity-skin.bind-effort";
var PORTRAIT_ANCHORS = [
  { level: 0, file: "stage-00.png" },
  { level: 3, file: "level-03.png" },
  { level: 4.5, file: "transition-03-06.png" },
  { level: 6, file: "stage-06.png" },
  { level: 9, file: "level-09.png" },
  { level: 11, file: "level-11.png" },
  { level: 12, file: "stage-12.png" },
  { level: 15, file: "level-15.png" },
  { level: 16, file: "transition-15-17.png" },
  { level: 17, file: "level-17.png" },
  { level: 19, file: "level-19.png" },
  { level: 21, file: "stage-21.png" },
  { level: 23, file: "level-23.png" },
  { level: 24, file: "transition-23-25.png" },
  { level: 25, file: "level-25.png" },
  { level: 28, file: "level-28.png" },
  { level: 30, file: "stage-30.png" }
];
var cssVariables = [
  "--musk-strength",
  "--musk-page",
  "--musk-bg-base",
  "--musk-layer-1",
  "--musk-layer-2",
  "--musk-layer-3",
  "--musk-sidebar",
  "--musk-ink",
  "--musk-secondary",
  "--musk-tertiary",
  "--musk-border",
  "--musk-accent",
  "--musk-accent-hover",
  "--musk-hover",
  "--musk-portrait-opacity"
];
var SkinPresenter = class {
  scope;
  theme;
  root;
  video;
  poster;
  portrait;
  preloads;
  enabled = true;
  // Default to the max frame so the first paint after load is the dark shell;
  // starting at 0 flashed the light palette before the directory resolved.
  frame = PREVIEW_MAX_FRAME;
  pendingFrame = PREVIEW_MAX_FRAME;
  raf = 0;
  disposed = false;
  unsubscribe;
  constructor(scope, theme) {
    this.scope = scope;
    this.theme = theme;
    this.root = document.createElement("div");
    this.root.className = "musk-skin-backdrop";
    this.root.dataset.plugin = PACKAGE_ID;
    this.root.dataset.media = "sequence";
    this.root.setAttribute("aria-hidden", "true");
    this.video = document.createElement("video");
    this.video.muted = true;
    this.video.playsInline = true;
    this.video.preload = "auto";
    this.poster = document.createElement("img");
    this.poster.className = "musk-skin-poster";
    this.poster.src = `${ASSET_PREFIX}/musk-poster.png`;
    this.poster.alt = "";
    this.portrait = document.createElement("img");
    this.portrait.className = "musk-skin-sequence-frame";
    this.portrait.alt = "";
    this.portrait.draggable = false;
    this.portrait.addEventListener("error", this.handleSequenceError);
    this.preloads = PORTRAIT_ANCHORS.map(({ file }) => {
      const image = new Image();
      image.src = `${ASSET_PREFIX}/portrait-source-v2/${file}`;
      return image;
    });
    this.root.append(this.video, this.portrait, this.poster);
    document.body.prepend(this.root);
    this.poster.addEventListener("error", this.handlePosterError);
    this.unsubscribe = scope.subscribe(() => this.syncSettings());
    this.syncSettings();
  }
  handleMetadata = () => {
    this.seek(this.frame);
  };
  handleVideoError = () => {
    this.root.dataset.media = "poster";
  };
  handleSequenceError = () => {
    this.root.dataset.media = "video";
  };
  handlePosterError = () => {
    this.root.dataset.media = "color";
  };
  syncSettings() {
    this.setEnabled(this.scope.getSnapshot().enabled);
  }
  isEnabled() {
    return this.enabled;
  }
  getFrame() {
    return this.frame;
  }
  setEnabled(enabled) {
    this.enabled = enabled;
    if (enabled) {
      if (!this.root.isConnected) document.body.prepend(this.root);
      document.body.dataset.muskSkin = "on";
      this.applyFrame();
    } else {
      this.root.remove();
      delete document.body.dataset.muskSkin;
      delete document.body.dataset.muskStage;
      for (const name of cssVariables) document.body.style.removeProperty(name);
    }
  }
  setFrame(frame) {
    this.pendingFrame = Math.min(PREVIEW_MAX_FRAME, Math.max(0, Math.round(frame)));
    this.frame = this.pendingFrame;
    if (!this.enabled) return;
    if (this.raf !== 0) return;
    this.raf = requestAnimationFrame(() => {
      this.raf = 0;
      this.frame = this.pendingFrame;
      this.applyFrame();
    });
  }
  applyFrame() {
    const palette = paletteForFrame(this.frame);
    const body = document.body;
    this.syncNativeTheme(palette.stage === 5 ? "dark" : "light");
    body.dataset.muskStage = String(palette.stage);
    body.style.setProperty("--musk-strength", String(palette.strength));
    body.style.setProperty("--musk-page", palette.page);
    body.style.setProperty("--musk-bg-base", palette.base);
    body.style.setProperty("--musk-layer-1", palette.layer1);
    body.style.setProperty("--musk-layer-2", palette.layer2);
    body.style.setProperty("--musk-layer-3", palette.layer3);
    body.style.setProperty("--musk-sidebar", palette.sidebar);
    body.style.setProperty("--musk-ink", palette.ink);
    body.style.setProperty("--musk-secondary", palette.secondary);
    body.style.setProperty("--musk-tertiary", palette.tertiary);
    body.style.setProperty("--musk-border", palette.border);
    body.style.setProperty("--musk-accent", palette.accent);
    body.style.setProperty("--musk-accent-hover", palette.accentHover);
    body.style.setProperty("--musk-hover", palette.hover);
    body.style.setProperty("--musk-portrait-opacity", palette.portraitOpacity);
    this.updatePortrait(palette.level);
    this.seek(this.frame);
  }
  syncNativeTheme(theme = paletteForFrame(this.frame).stage === 5 ? "dark" : "light") {
    if (!this.enabled || this.theme.getTheme().preference === theme) return;
    this.theme.setTheme(theme);
  }
  updatePortrait(level) {
    const { lowerIndex, upperIndex, mix: mix2 } = portraitBlendForLevel(
      level,
      PORTRAIT_ANCHORS.map((anchor) => anchor.level)
    );
    const lower = PORTRAIT_ANCHORS[lowerIndex];
    const upper = PORTRAIT_ANCHORS[upperIndex];
    const selected = mix2 >= 0.5 ? upper : lower;
    const source = `${ASSET_PREFIX}/portrait-source-v2/${selected.file}`;
    if (this.portrait.getAttribute("src") !== source) this.portrait.src = source;
  }
  seek(frame) {
    if (this.video.readyState < 1 || this.video.duration === 0) return;
    const duration = Number.isFinite(this.video.duration) ? this.video.duration : 0;
    const target = Math.min(Math.max(0, duration - 1e-3), frame / PREVIEW_MAX_FRAME * duration);
    if (Math.abs(this.video.currentTime - target) > 0.025) this.video.currentTime = target;
  }
  async choose(enabled) {
    this.setEnabled(enabled);
    try {
      await this.scope.set(enabled);
    } catch (error) {
      this.syncSettings();
      throw error;
    }
  }
  dispose() {
    if (this.disposed) return;
    this.disposed = true;
    this.unsubscribe();
    if (this.raf !== 0) cancelAnimationFrame(this.raf);
    this.video.pause();
    this.video.removeEventListener("loadedmetadata", this.handleMetadata);
    this.video.removeEventListener("error", this.handleVideoError);
    this.portrait.removeEventListener("error", this.handleSequenceError);
    this.poster.removeEventListener("error", this.handlePosterError);
    for (const image of this.preloads) image.src = "";
    this.root.remove();
    document.body.removeAttribute("data-musk-skin");
    delete document.body.dataset.muskStage;
    for (const name of cssVariables) document.body.style.removeProperty(name);
  }
};
function modelReasoning(state) {
  const current = state.current;
  if (current === null) return null;
  const group = state.groups.find((item) => item.id === current.provider);
  const model = group?.models.find((item) => item.id === current.model);
  if (model?.reasoning === void 0) return null;
  return {
    selection: current,
    efforts: model.reasoning.efforts,
    defaultEffort: model.reasoning.defaultEffort
  };
}
function MuskEffortSlider({ directory, load, select, presenter, scope }) {
  const state = (0, import_react.useSyncExternalStore)(
    (listener) => directory.subscribe(listener),
    () => directory.getSnapshot()
  );
  const skin = (0, import_react.useSyncExternalStore)(
    (listener) => scope.subscribe(listener),
    () => scope.getSnapshot()
  );
  const reasoning = (0, import_react.useMemo)(() => modelReasoning(state), [state]);
  const efforts = reasoning?.efforts ?? [];
  const committedIndex = selectedEffortIndex(
    efforts,
    reasoning?.selection.reasoningEffort,
    reasoning?.defaultEffort
  );
  const committedFrame = committedIndex < 0 ? PREVIEW_MAX_FRAME : frameForEffort(committedIndex, efforts.length);
  const bindEffort = skin.bindEffort;
  const [frame, setFrame] = (0, import_react.useState)(() => bindEffort ? committedFrame : presenter.getFrame());
  const [pending, setPending] = (0, import_react.useState)(false);
  const [failed, setFailed] = (0, import_react.useState)(false);
  const [interacting, setInteracting] = (0, import_react.useState)(false);
  const dragging = (0, import_react.useRef)(false);
  const dragStartFrame = (0, import_react.useRef)(frame);
  const enabled = skin.enabled;
  (0, import_react.useEffect)(() => {
    if (enabled) load();
  }, [enabled, load]);
  (0, import_react.useEffect)(() => {
    if (!bindEffort || dragging.current || pending) return;
    setFrame(committedFrame);
    presenter.setFrame(committedFrame);
  }, [bindEffort, committedFrame, pending, presenter]);
  if (!enabled) return null;
  if (bindEffort && (reasoning === null || efforts.length < 2)) return null;
  const previewIndex = nearestEffortIndex(frame, efforts);
  const previewEffort = efforts[previewIndex];
  const progressRatio = frame / PREVIEW_MAX_FRAME;
  const tooltipLabel = indicatorLabel(frame, bindEffort ? efforts : []);
  const commit = async (rawFrame) => {
    if (!bindEffort) {
      dragging.current = false;
      setFrame(rawFrame);
      presenter.setFrame(rawFrame);
      return;
    }
    const targetIndex = nearestEffortIndex(rawFrame, efforts);
    const target = efforts[targetIndex];
    if (target === void 0) return;
    const targetFrame = frameForEffort(targetIndex, efforts.length);
    dragging.current = false;
    setFrame(targetFrame);
    presenter.setFrame(targetFrame);
    if (targetIndex === committedIndex || pending) return;
    setPending(true);
    setFailed(false);
    const accepted = await select({
      provider: reasoning.selection.provider,
      model: reasoning.selection.model,
      reasoningEffort: target.id
    });
    setPending(false);
    if (!accepted) {
      setFailed(true);
      setFrame(committedFrame);
      presenter.setFrame(committedFrame);
    }
  };
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
    "div",
    {
      className: "musk-effort-control",
      "data-plugin": PACKAGE_ID,
      "data-state": failed ? "error" : pending ? "pending" : "ready",
      title: bindEffort ? previewEffort?.name : void 0,
      children: [
        interacting && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          "output",
          {
            className: "musk-effort-control__tooltip",
            style: { "--musk-slider-ratio": progressRatio },
            children: tooltipLabel
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "musk-effort-control__ticks", "aria-hidden": "true", children: efforts.map((effort, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          "i",
          {
            className: "musk-effort-control__tick",
            style: { left: `${frameForEffort(index, efforts.length) / PREVIEW_MAX_FRAME * 100}%` }
          },
          effort.id
        )) }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          "input",
          {
            className: "musk-effort-control__range",
            type: "range",
            min: 0,
            max: PREVIEW_MAX_FRAME,
            step: 1,
            value: frame,
            disabled: pending || state.status === "selecting",
            "aria-label": bindEffort ? "\u601D\u8003\u7B49\u7EA7" : "\u76AE\u80A4\u8FDB\u5EA6",
            "aria-valuetext": bindEffort ? previewEffort?.name ?? "" : tooltipLabel,
            onPointerDown: () => {
              dragging.current = true;
              dragStartFrame.current = frame;
              setInteracting(true);
            },
            onInput: (event) => {
              dragging.current = true;
              const next = Number(event.currentTarget.value);
              setFrame(next);
              presenter.setFrame(next);
            },
            onPointerUp: (event) => {
              setInteracting(false);
              void commit(Number(event.currentTarget.value));
            },
            onPointerCancel: () => {
              setInteracting(false);
              dragging.current = false;
              setFrame(dragStartFrame.current);
              presenter.setFrame(dragStartFrame.current);
            },
            onKeyUp: (event) => {
              setInteracting(false);
              if (event.key !== "Escape") void commit(Number(event.currentTarget.value));
            },
            onBlur: (event) => {
              setInteracting(false);
              if (dragging.current) void commit(Number(event.currentTarget.value));
            },
            onKeyDown: (event) => {
              setInteracting(true);
              if (event.key === "Escape" && !pending) {
                setInteracting(false);
                dragging.current = false;
                setFrame(dragStartFrame.current);
                presenter.setFrame(dragStartFrame.current);
              }
            }
          }
        )
      ]
    }
  );
}
var NATIVE_APPEARANCE_GROUP = '[class*="_8HJdBW_group"]';
var NATIVE_APPEARANCE_ROW = '[class*="_8HJdBW_cubeRow"]';
var MUSK_APPEARANCE_BUTTON = "musk-appearance-choice";
var MUSK_BINDING_CONTROL = "musk-appearance-binding";
var MUSK_BINDING_INPUT = "musk-appearance-binding__input";
function installMuskAppearanceButton(scope, presenter) {
  let pending = false;
  const hookedNativeButtons = /* @__PURE__ */ new Set();
  const nativeClickHandlers = /* @__PURE__ */ new Map();
  const sync = () => {
    const group = [...document.querySelectorAll(NATIVE_APPEARANCE_GROUP)].find((node) => node.querySelector('[class*="_8HJdBW_themeCube"]'));
    const row = group?.querySelector(NATIVE_APPEARANCE_ROW);
    if (row === void 0 || row === null) return;
    let customButton = row.querySelector(`.${MUSK_APPEARANCE_BUTTON}`);
    if (customButton === null) {
      customButton = document.createElement("button");
      customButton.className = MUSK_APPEARANCE_BUTTON;
      customButton.type = "button";
      customButton.dataset.plugin = PACKAGE_ID;
      customButton.setAttribute("aria-label", "\u6ED1\u52A8\u53D8\u7956 \xB7 \u9A6C\u5723\u76AE\u80A4");
      const icon = document.createElement("span");
      icon.className = "musk-appearance-choice__icon";
      icon.setAttribute("aria-hidden", "true");
      icon.textContent = "\u25C8";
      const label = document.createElement("span");
      label.className = "musk-appearance-choice__label";
      label.textContent = document.documentElement.lang.toLowerCase().startsWith("en") ? "Musk" : "\u6ED1\u52A8\u53D8\u7956 \xB7 \u9A6C\u5723";
      customButton.append(icon, label);
      customButton.addEventListener("click", () => {
        if (pending || scope.getSnapshot().enabled) return;
        pending = true;
        sync();
        void presenter.choose(true).finally(() => {
          pending = false;
          sync();
        });
      });
    }
    if (customButton.parentElement !== row) row.append(customButton);
    const snapshot = scope.getSnapshot();
    customButton.disabled = pending;
    customButton.setAttribute("aria-pressed", String(snapshot.enabled));
    let bindingControl = group.querySelector(`.${MUSK_BINDING_CONTROL}`);
    if (!snapshot.enabled) {
      bindingControl?.remove();
      bindingControl = null;
    } else if (bindingControl === null) {
      bindingControl = document.createElement("label");
      bindingControl.className = MUSK_BINDING_CONTROL;
      bindingControl.dataset.plugin = PACKAGE_ID;
      const bindingCopy = document.createElement("span");
      bindingCopy.className = "musk-appearance-binding__copy";
      const bindingLabel = document.createElement("span");
      bindingLabel.className = "musk-appearance-binding__label";
      const bindingText = document.documentElement.lang.toLowerCase().startsWith("en") ? "Bind Musk slider to reasoning level" : "\u6ED1\u52A8\u53D8\u7956 \xB7 \u9A6C\u5723\u7ED1\u5B9A\u601D\u8003\u7B49\u7EA7";
      bindingLabel.textContent = bindingText;
      const bindingDescription = document.createElement("span");
      bindingDescription.className = "musk-appearance-binding__description";
      bindingDescription.id = "musk-appearance-binding-description";
      bindingDescription.textContent = document.documentElement.lang.toLowerCase().startsWith("en") ? "When off, the slider does not change the reasoning level." : "\u5173\u95ED\u4E4B\u540E\u6ED1\u5757\u4E0D\u8054\u52A8\u601D\u8003\u7B49\u7EA7";
      bindingCopy.append(bindingLabel, bindingDescription);
      const bindingInput = document.createElement("input");
      bindingInput.className = MUSK_BINDING_INPUT;
      bindingInput.type = "checkbox";
      bindingInput.setAttribute("role", "switch");
      bindingInput.setAttribute("aria-label", bindingText);
      bindingInput.setAttribute("aria-describedby", bindingDescription.id);
      bindingInput.addEventListener("change", () => {
        void scope.setBindEffort(bindingInput.checked).catch(() => sync());
      });
      bindingControl.append(bindingCopy, bindingInput);
      group.append(bindingControl);
    }
    if (bindingControl !== null) {
      const bindingInput = bindingControl.querySelector(`.${MUSK_BINDING_INPUT}`);
      if (bindingInput !== null) {
        bindingInput.checked = snapshot.bindEffort;
        bindingInput.setAttribute("aria-checked", String(snapshot.bindEffort));
        bindingInput.disabled = pending;
      }
    }
    for (const nativeButton of row.querySelectorAll('[class*="_8HJdBW_themeCube"]')) {
      if (hookedNativeButtons.has(nativeButton)) continue;
      hookedNativeButtons.add(nativeButton);
      const handleNativeClick = () => {
        if (pending || !scope.getSnapshot().enabled) return;
        pending = true;
        sync();
        void presenter.choose(false).finally(() => {
          pending = false;
          sync();
        });
      };
      nativeClickHandlers.set(nativeButton, handleNativeClick);
      nativeButton.addEventListener("click", handleNativeClick, { capture: true });
    }
  };
  const observer = new MutationObserver(sync);
  observer.observe(document.body, { childList: true, subtree: true });
  const unsubscribe = scope.subscribe(sync);
  sync();
  return () => {
    observer.disconnect();
    unsubscribe();
    for (const [nativeButton, handleNativeClick] of nativeClickHandlers) {
      nativeButton.removeEventListener("click", handleNativeClick, { capture: true });
    }
    document.querySelectorAll(`.${MUSK_APPEARANCE_BUTTON}`).forEach((button) => button.remove());
    document.querySelectorAll(`.${MUSK_BINDING_CONTROL}`).forEach((control) => control.remove());
  };
}
var inject = [
  "slots",
  "sessions",
  "modelDirectories",
  "locale",
  "theme"
];
function createPreferenceStore() {
  let snapshot = {
    enabled: localStorage.getItem(PREFERENCE_KEY) !== "0",
    bindEffort: localStorage.getItem(BIND_EFFORT_KEY) !== "0"
  };
  const listeners = /* @__PURE__ */ new Set();
  const onStorage = (event) => {
    if (event.key !== PREFERENCE_KEY && event.key !== BIND_EFFORT_KEY) return;
    const next = {
      enabled: event.key === PREFERENCE_KEY ? event.newValue !== "0" : snapshot.enabled,
      bindEffort: event.key === BIND_EFFORT_KEY ? event.newValue !== "0" : snapshot.bindEffort
    };
    if (next.enabled === snapshot.enabled && next.bindEffort === snapshot.bindEffort) return;
    snapshot = next;
    for (const listener of listeners) listener();
  };
  window.addEventListener("storage", onStorage);
  return {
    getSnapshot: () => snapshot,
    subscribe(listener) {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
    async set(enabled) {
      if (enabled === snapshot.enabled) return;
      localStorage.setItem(PREFERENCE_KEY, enabled ? "1" : "0");
      snapshot = { ...snapshot, enabled };
      for (const listener of listeners) listener();
    },
    async setBindEffort(bindEffort) {
      if (bindEffort === snapshot.bindEffort) return;
      localStorage.setItem(BIND_EFFORT_KEY, bindEffort ? "1" : "0");
      snapshot = { ...snapshot, bindEffort };
      for (const listener of listeners) listener();
    },
    dispose() {
      window.removeEventListener("storage", onStorage);
      listeners.clear();
    }
  };
}
function apply(ctx) {
  const style = document.createElement("style");
  style.dataset.plugin = PACKAGE_ID;
  style.textContent = resolveSkinStyles(skin_default);
  document.head.append(style);
  ctx.effect(() => () => style.remove(), "musk-intensity-skin: scoped styles");
  const scope = createPreferenceStore();
  ctx.effect(() => () => scope.dispose(), "musk-intensity-skin: appearance preference");
  const theme = ctx.get("theme");
  const presenter = new SkinPresenter(scope, theme);
  ctx.effect(() => () => presenter.dispose(), "musk-intensity-skin: backdrop presenter");
  ctx.effect(
    () => installMuskAppearanceButton(scope, presenter),
    "musk-intensity-skin: native appearance extension"
  );
  ctx.effect(
    () => ctx.locale.register(LOCALE_NAMESPACE, {
      zh: {
        "appearance.title": "\u5916\u89C2",
        "appearance.light": "\u6D45\u8272",
        "appearance.dark": "\u6DF1\u8272",
        "appearance.system": "\u8DDF\u968F\u7CFB\u7EDF",
        "appearance.musk": "\u9A6C\u65AF\u514B"
      },
      en: {
        "appearance.title": "Appearance",
        "appearance.light": "Light",
        "appearance.dark": "Dark",
        "appearance.system": "System",
        "appearance.musk": "Musk"
      }
    }),
    "musk-intensity-skin: settings locale"
  );
  ctx.slots.inject("conversation.input.right", () => ctx.slots.register({
    name: "conversation.input.right",
    id: "musk-intensity-control",
    order: 10,
    inject: (sessionId) => {
      const available = ctx.sessions.subagentAddress(sessionId) === void 0;
      const directory = ctx.modelDirectories.directoryFor(sessionId);
      return {
        directory: directory.store,
        presenter,
        scope,
        load: () => {
          if (available) void directory.load().catch(() => void 0);
        },
        select: (selection) => available ? directory.select(selection).then(() => true, () => false) : Promise.resolve(false)
      };
    }
  }, MuskEffortSlider));
}
return module.exports;}});
//# sourceMappingURL=client.js.map
