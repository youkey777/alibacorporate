// 写真に写る布の左端を、元画像の座標でたどる。裾の折り返しも同じ線上に置く。
(() => {
  const room = document.querySelector('.room');
  const photo = room.querySelector('img');
  const canvas = room.querySelector('canvas');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const contours = {
    portrait: [[0,778],[340,763],[550,752],[700,742],[800,729],[900,707],
      [1000,676],[1060,656],[1100,638],[1140,600],[1180,553],[1220,497],
      [1260,459],[1300,432],[1335,409],[1350,419],[1375,459],[1392,505],
      [1414,534],[1435,579],[1466,652],[1490,652],[1505,754],[1540,760],[1728,760]],
    landscape: [[0,1336],[260,1314],[370,1306],[420,1298],[470,1280],[520,1252],
      [560,1230],[600,1200],[620,1178],[647,1135],[678,1080],[716,1034],
      [762,996],[775,1011],[793,1046],[813,1092],[840,1141],[857,1199],
      [872,1199],[887,1260],[895,1302],[935,1302],[992,1302]]
  };
  // 曲線に沿った細かい三角網。下ほど自由にし、奥の固定された布と窓枠は描画範囲から除外。
  function geometry(w, h) {
    const wide = w > h;
    const edge = wide ? contours.landscape : contours.portrait;
    const vertices = [];
    const indices = [];
    const cols = 48;
    const rows = 128;
    const right = .89;
    const left = wide ? .55 : .34;
    const top = .27;
    const bottom = .92;
    for (let row = 0; row <= rows; row++) {
      const y = top + (bottom - top) * row / rows;
      const n = edge.findIndex(point => point[0] >= y*h);
      const [ay, ax] = edge[n-1];
      const [by, bx] = edge[n];
      const seam = (ax + (bx-ax) * (y*h-ay)/(by-ay)) / w;
      for (let col = 0; col <= cols; col++) {
        const x = left + (right-left)*col/cols;
        vertices.push(x,y,seam);
        if (row && col) {
          const i = row*(cols+1)+col;
          indices.push(i-cols-2,i-1,i, i-cols-2,i,i-cols-1);
        }
      }
    }
    return {vertices,indices,box:[left,top,right-left,bottom-top]};
  }
  const vertex = `
    attribute vec3 point;
    uniform vec4 box;
    uniform float seconds, gust, ratio;
    varying vec2 uv;
    varying float shade, alpha;
    void main() {
      uv = point.xy;
      float x = point.x, y = point.y, edge = point.z;
      float drape = smoothstep(.30,.78,y) * (1.0 - smoothstep(.83,.91,y));
      float pin = 1.0 - smoothstep(box.x + .29*box.z,box.x + box.z,x);
      float distance = x - edge;
      float falloff = smoothstep(box.x,box.x+.095,x);
      float phase = seconds*1.08 - y*3.1 + x*1.6;
      float pulse = .52 + .36*sin(phase) + .12*sin(1.77*phase+.8);
      float breath = .002 + .012*pulse + gust*.014;
      float fold = sin(23.0*x + y*3.0 - seconds*1.16);
      float weight = drape*pin*falloff;
      vec2 position = uv;
      position.x -= (breath + .0014*fold) * weight * ratio;
      position.y -= (.46*breath + .0018*fold) * weight;
      shade = .013 * weight * fold;
      alpha = smoothstep(-.065,-.009,distance) * (1.0 - smoothstep(.85,.91,y))
            * smoothstep(.27,.34,y) * (1.0-smoothstep(box.x+box.z-.035,box.x+box.z,x));
      vec2 ndc = (position - box.xy) / box.zw;
      gl_Position = vec4(ndc.x*2.0-1.0,1.0-2.0*ndc.y,0.,1.);
    }`;
  const fragment = `
    precision highp float;
    uniform sampler2D photograph;
    varying vec2 uv;
    varying float shade, alpha;
    void main() {
      gl_FragColor = vec4(texture2D(photograph,uv).rgb*(1.0+shade),alpha);
    }`;
  let visible = false;
  let frame = 0;
  let elapsed = 0;
  let previous = 0;
  let gustStart = null;
  let loaded = '';
  let release;
  let paint;
  let gl;
  function shader(type, code) {
    const handle = gl.createShader(type);
    gl.shaderSource(handle, code);
    gl.compileShader(handle);
    if (!gl.getShaderParameter(handle,gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(handle));
    return handle;
  }
  function setup() {
    if (!photo.naturalWidth || reduced.matches || (paint && loaded === photo.currentSrc)) return;
    release?.();
    canvas.hidden = true;
    paint = null;
    // 利用できない環境は、最初に描画した写真をそのまま残す。
    try {
      gl = canvas.getContext('webgl', {alpha:true, antialias:false, premultipliedAlpha:false, powerPreference:'low-power'});
      if (!gl || gl.isContextLost()) return;
      const program = gl.createProgram();
      for (const [kind, code] of [[gl.VERTEX_SHADER,vertex],[gl.FRAGMENT_SHADER,fragment]]) {
        const part = shader(kind,code);
        gl.attachShader(program,part);
        gl.deleteShader(part);
      }
      gl.linkProgram(program);
      if (!gl.getProgramParameter(program,gl.LINK_STATUS)) return;
      gl.useProgram(program);
      const texture = gl.createTexture();
      gl.bindTexture(gl.TEXTURE_2D,texture);
      gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
      gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,photo);
      const {vertices,indices,box} = geometry(photo.naturalWidth,photo.naturalHeight);
      const [x,y,w,h] = box;
      Object.assign(canvas.style,{left:x*100+'%',top:y*100+'%',width:w*100+'%',height:h*100+'%'});
      const buffers = [];
      const put = (target, data) => {
        const buffer = gl.createBuffer();
        buffers.push(buffer);
        gl.bindBuffer(target,buffer);
        gl.bufferData(target,data,gl.STATIC_DRAW);
      };
      put(gl.ARRAY_BUFFER,new Float32Array(vertices));
      put(gl.ELEMENT_ARRAY_BUFFER,new Uint16Array(indices));
      const attr = gl.getAttribLocation(program,'point');
      gl.enableVertexAttribArray(attr);
      gl.vertexAttribPointer(attr,3,gl.FLOAT,false,0,0);
      const uniform = key => gl.getUniformLocation(program,key);
      const time = uniform('seconds');
      const strength = uniform('gust');
      gl.uniform4fv(uniform('box'),box);
      gl.uniform1f(uniform('ratio'),photo.naturalHeight/photo.naturalWidth);
      paint = (seconds,gust) => {
        gl.clear(gl.COLOR_BUFFER_BIT);
        gl.uniform1f(time,seconds);
        gl.uniform1f(strength,gust);
        gl.drawElements(gl.TRIANGLES,indices.length,gl.UNSIGNED_SHORT,0);
        canvas.hidden = false;
      };
      loaded = photo.currentSrc;
      release = () => {
        gl.deleteTexture(texture);
        buffers.forEach(buffer => gl.deleteBuffer(buffer));
        gl.deleteProgram(program);
      };
      resize();
    } catch {
      paint = null;
      canvas.hidden = true;
    }
    schedule();
  }
  function resize() {
    if (!paint) return;
    const scale = Math.min(devicePixelRatio,1.5,2100/room.clientWidth);
    canvas.width = Math.round(room.clientWidth*parseFloat(canvas.style.width)*scale/100);
    canvas.height = Math.round(room.clientHeight*parseFloat(canvas.style.height)*scale/100);
    gl.viewport(0,0,canvas.width,canvas.height);
  }
  function tick(now) {
    frame = 0;
    if (!visible || reduced.matches || document.hidden || !paint) {
      schedule();
      return;
    }
    if (previous) elapsed += Math.min(60,now-previous)/1000;
    previous = now;
    const progress = gustStart === null ? 1 : Math.min(1,Math.max(0,(now-gustStart)/1800));
    paint(elapsed,Math.sin(progress*Math.PI)**2);
    schedule();
  }
  function schedule() {
    if (!visible || reduced.matches || document.hidden || !paint) {
      cancelAnimationFrame(frame);
      previous = frame = 0;
      if (reduced.matches) canvas.hidden = true;
      return;
    }
    if (!frame) frame = requestAnimationFrame(tick);
  }
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    schedule();
  }).observe(document.querySelector('.entry'));
  new ResizeObserver(resize).observe(room);
  window.addEventListener('scroll', () => {
    if (scrollY > 0 && gustStart === null && !reduced.matches) gustStart = performance.now();
  },{passive:true});
  document.addEventListener('visibilitychange',schedule);
  reduced.addEventListener('change', () => {
    if (!reduced.matches) setup();
    schedule();
  });
  canvas.addEventListener('webglcontextlost',event => {
    event.preventDefault();
    canvas.hidden = true;
    paint = release = null;
    schedule();
  });
  canvas.addEventListener('webglcontextrestored',setup);
  photo.addEventListener('load',setup);
  if (photo.complete) setup();
})();