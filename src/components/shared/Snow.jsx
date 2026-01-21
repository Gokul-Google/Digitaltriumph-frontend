import React, { useEffect } from "react";

export default function SnowGL() {
  useEffect(() => {
    if (new Date().getMonth() !== 11) return;

    const canvas = document.getElementById("snow");
    const gl = canvas.getContext("webgl");
    if (!gl) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    gl.viewport(0, 0, canvas.width, canvas.height);

    /* ============ SHADERS ============ */

    const vs = `
      attribute vec3 a_pos;
      uniform vec2 u_res;
      varying float v_depth;

      void main() {
        vec2 pos = a_pos.xy / u_res;
        gl_Position = vec4(pos * 2.0 - 1.0, 0, 1);
        gl_Position.y *= -1.0;

        v_depth = a_pos.z;
        gl_PointSize = mix(1.5, 6.0, 1.0 - v_depth);
      }
    `;

    const fs = `
      precision mediump float;
      varying float v_depth;

      void main() {
        float d = distance(gl_PointCoord, vec2(0.5));
        if (d > 0.5) discard;

        float alpha = smoothstep(0.5, 0.1, d) * (1.0 - v_depth);
        gl_FragColor = vec4(1.0, 1.0, 1.0, alpha);
      }
    `;

    const compile = (type, src) => {
      const s = gl.createShader(type);
      gl.shaderSource(s, src);
      gl.compileShader(s);
      return s;
    };

    const program = gl.createProgram();
    gl.attachShader(program, compile(gl.VERTEX_SHADER, vs));
    gl.attachShader(program, compile(gl.FRAGMENT_SHADER, fs));
    gl.linkProgram(program);
    gl.useProgram(program);

    /* ============ SNOW DATA ============ */

    const COUNT = 220;
    const flakes = Array.from({ length: COUNT }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      z: Math.random(), // depth (0 = near, 1 = far)
      speed: Math.random() * 0.8 + 0.3,
      drift: Math.random() * 1.5,
    }));

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);

    const posLoc = gl.getAttribLocation(program, "a_pos");
    gl.enableVertexAttribArray(posLoc);
    gl.vertexAttribPointer(posLoc, 3, gl.FLOAT, false, 0, 0);

    const resLoc = gl.getUniformLocation(program, "u_res");
    gl.uniform2f(resLoc, canvas.width, canvas.height);

    gl.enable(gl.BLEND);
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
    gl.clearColor(0, 0, 0, 0);

    /* ============ ANIMATION ============ */

    let wind = 0;

    function animate() {
      gl.clear(gl.COLOR_BUFFER_BIT);

      wind += 0.002;

      const data = [];
      flakes.forEach(f => {
        f.y += f.speed * (1.0 - f.z);
        f.x += Math.sin(wind + f.y * 0.01) * f.drift;

        if (f.y > canvas.height) {
          f.y = -10;
          f.x = Math.random() * canvas.width;
        }

        data.push(f.x, f.y, f.z);
      });

      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(data), gl.DYNAMIC_DRAW);
      gl.drawArrays(gl.POINTS, 0, flakes.length);

      requestAnimationFrame(animate);
    }

    animate();
  }, []);

  return (
    <canvas
      id="snow"
      className="fixed inset-0 pointer-events-none z-[9999]"
    />
  );
}
