/* =====================================================
   WireframeWaves — Reusable Three.js 3D Shader Background
   Theme: #070B14 | #3B82F6 (Blue) | #8B5CF6 (Purple)
   Zero build step | Graceful static CSS fallback | Full cleanup
   ===================================================== */
(function (global) {
    "use strict";

    function isWebGLAvailable() {
        try {
            const c = document.createElement("canvas");
            return !!(
                global.WebGLRenderingContext &&
                (c.getContext("webgl2") || c.getContext("webgl") || c.getContext("experimental-webgl"))
            );
        } catch {
            return false;
        }
    }

    function createFallback(container) {
        container.classList.add("waves-fallback");
        return {
            destroy() {
                container.classList.remove("waves-fallback");
            }
        };
    }

    function mount(container) {
        if (!container) return { destroy() {} };

        if (!global.THREE || !isWebGLAvailable()) {
            return createFallback(container);
        }

        const THREE = global.THREE;
        const isMobile = global.innerWidth < 768;
        const prefersReduced = global.matchMedia("(prefers-reduced-motion: reduce)").matches;
        // Keep waves calmly animated & mouse-reactive on laptops even if Windows Battery Saver sets reduced-motion
        const speedMultiplier = prefersReduced ? 0.6 : 1.0;

        let renderer;
        try {
            renderer = new THREE.WebGLRenderer({
                antialias: !isMobile,
                alpha: true,
                powerPreference: "high-performance"
            });
        } catch {
            return createFallback(container);
        }

        const dprCap = isMobile ? 1.25 : 1.75;
        renderer.setPixelRatio(Math.min(global.devicePixelRatio || 1, dprCap));
        renderer.setSize(global.innerWidth, global.innerHeight);
        renderer.setClearColor(0x000000, 0);

        const canvas = renderer.domElement;
        canvas.setAttribute("aria-hidden", "true");
        canvas.className = "waves-canvas";
        container.appendChild(canvas);

        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(
            48,
            global.innerWidth / Math.max(1, global.innerHeight),
            0.1,
            120
        );
        camera.position.set(0, 5.2, 13.5);
        camera.lookAt(0, -0.4, -2.5);

        // Efficient responsive plane resolution
        const segX = isMobile ? 48 : 96;
        const segY = isMobile ? 32 : 60;
        const planeGeo = new THREE.PlaneGeometry(34, 24, segX, segY);
        planeGeo.rotateX(-Math.PI * 0.44);

        const isDarkNow = () => document.body.classList.contains("dark");

        const uniforms = {
            uTime: { value: 0 },
            uMouse: { value: new THREE.Vector2(0, 0) },
            uMouseStrength: { value: 0 },
            uColorBlue: { value: new THREE.Color("#3B82F6") },
            uColorPurple: { value: new THREE.Color("#8B5CF6") },
            uOpacity: { value: isDarkNow() ? 0.52 : 0.32 }
        };

        const vertexShader = /* glsl */ `
            uniform float uTime;
            uniform vec2 uMouse;
            uniform float uMouseStrength;

            varying float vElevation;
            varying float vDepth;
            varying float vMouseGlow;
            varying vec2 vUv;

            void main() {
                vUv = uv;
                vec3 pos = position;

                // Smooth layered organic wave motion
                float wave1 = sin(pos.x * 0.28 + uTime * 0.68) * cos(pos.z * 0.26 + uTime * 0.48) * 1.25;
                float wave2 = sin(pos.x * 0.52 - uTime * 0.44 + pos.z * 0.32) * 0.48;
                float wave3 = cos(pos.z * 0.62 - uTime * 0.54) * 0.32;

                // Responsive laptop trackpad/mouse ripple & glow
                vec2 mouseWorld = vec2(uMouse.x * 12.0, -uMouse.y * 8.5 - 1.5);
                float distToMouse = distance(pos.xz, mouseWorld);
                float glow = exp(-distToMouse * distToMouse * 0.045) * uMouseStrength;
                float mouseRipple = glow * 1.45;
                float gentleRing = sin(distToMouse * 1.4 - uTime * 2.8) * exp(-distToMouse * 0.2) * 0.28 * uMouseStrength;

                float elevation = wave1 + wave2 + wave3 + mouseRipple + gentleRing;
                pos.y += elevation;

                vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
                vElevation = elevation;
                vDepth = -mvPosition.z;
                vMouseGlow = glow;

                gl_Position = projectionMatrix * mvPosition;
            }
        `;

        const fragmentShader = /* glsl */ `
            uniform vec3 uColorBlue;
            uniform vec3 uColorPurple;
            uniform float uOpacity;

            varying float vElevation;
            varying float vDepth;
            varying float vMouseGlow;
            varying vec2 vUv;

            void main() {
                // Blend smoothly between blue (#3B82F6) and purple (#8B5CF6)
                float mixFactor = smoothstep(-1.4, 1.6, vElevation) * 0.72 + vUv.x * 0.28;
                vec3 color = mix(uColorBlue, uColorPurple, clamp(mixFactor, 0.0, 1.0));

                // Subtle luminous highlight on wave crests & under the mouse cursor
                float crest = smoothstep(0.6, 1.8, vElevation) * 0.32;
                float cursorBoost = vMouseGlow * 0.75;
                color += vec3(crest * 0.65 + cursorBoost * 0.45, crest * 0.78 + cursorBoost * 0.72, crest + cursorBoost);

                // Smooth edge fade + perspective depth fog so no hard edges ever show
                float edgeX = smoothstep(0.0, 0.16, vUv.x) * smoothstep(1.0, 0.84, vUv.x);
                float edgeY = smoothstep(0.0, 0.2, vUv.y) * smoothstep(1.0, 0.78, vUv.y);
                float depthFade = smoothstep(33.0, 7.2, vDepth);

                float alpha = clamp(
                    uOpacity * edgeX * edgeY * depthFade * (0.52 + 0.48 * smoothstep(-1.3, 1.5, vElevation)) + vMouseGlow * 0.38 * edgeX * edgeY,
                    0.0,
                    0.95
                );
                gl_FragColor = vec4(color, alpha);
            }
        `;

        const waveMaterial = new THREE.ShaderMaterial({
            uniforms,
            vertexShader,
            fragmentShader,
            wireframe: true,
            transparent: true,
            depthWrite: false,
            blending: THREE.NormalBlending
        });

        const waveMesh = new THREE.Mesh(planeGeo, waveMaterial);
        waveMesh.position.set(0, -1.7, -2.5);
        scene.add(waveMesh);

        // Very subtle secondary vertex glow nodes for crisp 3D depth (no gaming sparkle)
        const pointsMaterial = new THREE.ShaderMaterial({
            uniforms: {
                uTime: uniforms.uTime,
                uMouse: uniforms.uMouse,
                uMouseStrength: uniforms.uMouseStrength,
                uColorBlue: uniforms.uColorBlue,
                uColorPurple: uniforms.uColorPurple,
                uOpacity: { value: isDarkNow() ? 0.3 : 0.16 },
                uPixelRatio: { value: renderer.getPixelRatio() }
            },
            vertexShader: /* glsl */ `
                uniform float uTime;
                uniform vec2 uMouse;
                uniform float uMouseStrength;
                uniform float uPixelRatio;
                varying float vElevation;
                varying float vDepth;
                varying vec2 vUv;

                void main() {
                    vUv = uv;
                    vec3 pos = position;
                    float wave1 = sin(pos.x * 0.28 + uTime * 0.68) * cos(pos.z * 0.26 + uTime * 0.48) * 1.25;
                    float wave2 = sin(pos.x * 0.52 - uTime * 0.44 + pos.z * 0.32) * 0.48;
                    float wave3 = cos(pos.z * 0.62 - uTime * 0.54) * 0.32;
                    vec2 mouseWorld = vec2(uMouse.x * 12.0, -uMouse.y * 8.5 - 1.5);
                    float d = distance(pos.xz, mouseWorld);
                    float glow = exp(-d * d * 0.045) * uMouseStrength;
                    float ripple = glow * 1.45;
                    float gentleRing = sin(d * 1.4 - uTime * 2.8) * exp(-d * 0.2) * 0.28 * uMouseStrength;
                    float elevation = wave1 + wave2 + wave3 + ripple + gentleRing;
                    pos.y += elevation;

                    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
                    vElevation = elevation;
                    vDepth = -mvPosition.z;
                    gl_PointSize = clamp(((34.0 + glow * 26.0) / max(1.0, vDepth)) * uPixelRatio, 1.8, 5.2);
                    gl_Position = projectionMatrix * mvPosition;
                }
            `,
            fragmentShader: /* glsl */ `
                uniform vec3 uColorBlue;
                uniform vec3 uColorPurple;
                uniform float uOpacity;
                varying float vElevation;
                varying float vDepth;
                varying vec2 vUv;

                void main() {
                    float dist = length(gl_PointCoord - vec2(0.5));
                    if (dist > 0.5) discard;
                    float soft = smoothstep(0.5, 0.08, dist);
                    float mixF = smoothstep(-1.3, 1.5, vElevation);
                    vec3 col = mix(uColorBlue, uColorPurple, mixF);
                    float edgeX = smoothstep(0.0, 0.18, vUv.x) * smoothstep(1.0, 0.82, vUv.x);
                    float edgeY = smoothstep(0.0, 0.22, vUv.y) * smoothstep(1.0, 0.76, vUv.y);
                    float depthFade = smoothstep(29.0, 7.5, vDepth);
                    gl_FragColor = vec4(col, soft * uOpacity * edgeX * edgeY * depthFade);
                }
            `,
            transparent: true,
            depthWrite: false
        });

        const wavePoints = new THREE.Points(planeGeo, pointsMaterial);
        wavePoints.position.copy(waveMesh.position);
        scene.add(wavePoints);

        // Smooth mouse tracking state
        const targetMouse = { x: 0, y: 0 };
        let targetStrength = 0;

        const onPointerMove = (e) => {
            targetMouse.x = (e.clientX / Math.max(1, global.innerWidth)) * 2 - 1;
            targetMouse.y = -((e.clientY / Math.max(1, global.innerHeight)) * 2 - 1);
            targetStrength = 1;
        };

        const onMouseLeave = () => {
            targetStrength = 0;
        };

        const onResize = () => {
            const w = global.innerWidth;
            const h = Math.max(1, global.innerHeight);
            camera.aspect = w / h;
            camera.updateProjectionMatrix();
            renderer.setSize(w, h);
            const newRatio = Math.min(global.devicePixelRatio || 1, w < 768 ? 1.25 : 1.75);
            renderer.setPixelRatio(newRatio);
            pointsMaterial.uniforms.uPixelRatio.value = newRatio;
        };

        // Sync light / dark theme transitions cleanly
        const syncTheme = () => {
            const dark = isDarkNow();
            uniforms.uOpacity.value = dark ? 0.56 : 0.34;
            pointsMaterial.uniforms.uOpacity.value = dark ? 0.52 : 0.28;
        };

        const themeObserver = new MutationObserver(syncTheme);
        themeObserver.observe(document.body, { attributes: true, attributeFilter: ["class"] });

        let animId = null;
        let lastTime = performance.now();
        let elapsed = 0;
        let destroyed = false;

        const renderFrame = (now) => {
            if (destroyed) return;
            const dt = Math.min((now - lastTime) * 0.001, 0.05);
            lastTime = now;
            elapsed += dt * speedMultiplier;

            uniforms.uTime.value = elapsed;
            uniforms.uMouse.value.x += (targetMouse.x - uniforms.uMouse.value.x) * 0.09;
            uniforms.uMouse.value.y += (targetMouse.y - uniforms.uMouse.value.y) * 0.09;
            uniforms.uMouseStrength.value += (targetStrength - uniforms.uMouseStrength.value) * 0.08;

            // Smooth subtle camera parallax responding to laptop mouse/trackpad
            camera.position.x += (uniforms.uMouse.value.x * 1.1 - camera.position.x) * 0.045;
            camera.position.y += ((5.2 + uniforms.uMouse.value.y * 0.45) - camera.position.y) * 0.04;
            camera.lookAt(0, -0.4, -2.5);

            renderer.render(scene, camera);
            animId = global.requestAnimationFrame(renderFrame);
        };

        const onVisibilityChange = () => {
            if (destroyed) return;
            if (document.hidden) {
                if (animId !== null) {
                    global.cancelAnimationFrame(animId);
                    animId = null;
                }
            } else if (animId === null) {
                lastTime = performance.now();
                animId = global.requestAnimationFrame(renderFrame);
            }
        };

        global.addEventListener("resize", onResize, { passive: true });
        document.addEventListener("visibilitychange", onVisibilityChange);
        global.addEventListener("pointermove", onPointerMove, { passive: true });
        global.addEventListener("mousemove", onPointerMove, { passive: true });
        global.addEventListener("mouseleave", onMouseLeave);

        // Handle WebGL context loss gracefully
        const onContextLost = (e) => {
            e.preventDefault();
            if (animId !== null) {
                global.cancelAnimationFrame(animId);
                animId = null;
            }
            container.classList.add("waves-fallback");
        };
        canvas.addEventListener("webglcontextlost", onContextLost);

        // Start smooth continuous animation immediately
        syncTheme();
        uniforms.uTime.value = 1.6;
        lastTime = performance.now();
        animId = global.requestAnimationFrame(renderFrame);

        return {
            destroy() {
                destroyed = true;
                if (animId !== null) {
                    global.cancelAnimationFrame(animId);
                    animId = null;
                }
                themeObserver.disconnect();
                global.removeEventListener("resize", onResize);
                document.removeEventListener("visibilitychange", onVisibilityChange);
                global.removeEventListener("pointermove", onPointerMove);
                global.removeEventListener("mousemove", onPointerMove);
                global.removeEventListener("mouseleave", onMouseLeave);
                canvas.removeEventListener("webglcontextlost", onContextLost);
                planeGeo.dispose();
                waveMaterial.dispose();
                pointsMaterial.dispose();
                renderer.dispose();
                if (canvas.parentNode === container) {
                    container.removeChild(canvas);
                }
            }
        };
    }

    global.WireframeWaves = { mount };
})(window);
