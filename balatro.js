import { Renderer, Program, Mesh, Triangle } from "https://cdn.jsdelivr.net/npm/ogl@1.0.11/dist/ogl.mjs";

function hexToVec4(hex) {
  let hexStr = hex.replace("#", "");
  let r = 0, g = 0, b = 0, a = 1;

  if (hexStr.length === 6) {
    r = parseInt(hexStr.slice(0, 2), 16) / 255;
    g = parseInt(hexStr.slice(2, 4), 16) / 255;
    b = parseInt(hexStr.slice(4, 6), 16) / 255;
  } else if (hexStr.length === 8) {
    r = parseInt(hexStr.slice(0, 2), 16) / 255;
    g = parseInt(hexStr.slice(2, 4), 16) / 255;
    b = parseInt(hexStr.slice(4, 6), 16) / 255;
    a = parseInt(hexStr.slice(6, 8), 16) / 255;
  }

  return [r, g, b, a];
}

export default class Balatro {
  constructor(options = {}) {
    this.options = {
      spinRotation: -2.0,
      spinSpeed: 7.0,
      offset: [0, 0],
      color1: "#DE443B",
      color2: "#006BB4",
      color3: "#162325",
      contrast: 3.5,
      lighting: 0.4,
      spinAmount: 0.25,
      pixelFilter: 745,
      spinEase: 1,
      isRotate: false,
      mouseInteraction: true,
      ...options
    };

    this.container = this.options.container;

    if (!this.container) {
      throw new Error("Balatro: container is required.");
    }

    this.init();
  }

  init() {
    const container = this.container;

    this.renderer = new Renderer();
    const gl = this.renderer.gl;

    gl.clearColor(0, 0, 0, 1);

    this.gl = gl;

    this.vertexShader = `
attribute vec2 uv;
attribute vec2 position;

varying vec2 vUv;

void main() {
    vUv = uv;
    gl_Position = vec4(position, 0.0, 1.0);
}
`;

    this.fragmentShader = `
precision highp float;

#define PI 3.14159265359

uniform float iTime;
uniform vec3 iResolution;
uniform float uSpinRotation;
uniform float uSpinSpeed;
uniform vec2 uOffset;
uniform vec4 uColor1;
uniform vec4 uColor2;
uniform vec4 uColor3;
uniform float uContrast;
uniform float uLighting;
uniform float uSpinAmount;
uniform float uPixelFilter;
uniform float uSpinEase;
uniform bool uIsRotate;
uniform vec2 uMouse;

varying vec2 vUv;
`;
  }
}
