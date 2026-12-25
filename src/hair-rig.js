import * as T from 'three'
import { knots, suspension } from './hair-motion.js'
export function tieHair(parent, geometry, material) {
  const bones = [],
    inverses = []
  for (const [i, centre] of knots.entries()) {
    const bone = new T.Bone()
    bone.name = 'Tie ' + i
    bone.position.fromArray(centre)
    if (i) bone.position.sub(new T.Vector3().fromArray(knots[i - 1]))
    inverses.push(new T.Matrix4().makeTranslation(-centre[0], -centre[1], -centre[2]))
    ;(bones[i - 1] ?? parent).add(bone)
    bones.push(bone)
  }
  const locks = new T.SkinnedMesh(geometry, material)
  locks.name = 'Haesol • bound hair'
  locks.bind(new T.Skeleton(bones, inverses), new T.Matrix4())
  locks.userData.keep = true
  locks.frustumCulled = false
  parent.add(locks)
  const advance = suspension()
  return (dt, yaw, pitch) => {
    const states = advance(dt, yaw, pitch)
    const rest = states[0]
    parent.rotation.set(rest.x, rest.y, 0, 'YXZ')
    for (let i = 1; i < bones.length; i++) {
      const { x, y, z } = states[i]
      bones[i].rotation.set(x, y, z, 'YXZ')
    }
  }
}

// Two feathered bands running along the strand tangent, using the scene
// lights for both. Radial fibres are faded above the pixel frequency.
export function strandSurface(filtered = false) {
  const m = new T.MeshPhongMaterial({
    vertexColors: true,
    shininess: 22,
    specular: 0x201921,
    ...(filtered ? { transparent: true, depthWrite: false } : { side: T.DoubleSide }),
  })
  if (filtered) m.userData.pixels = { value: 1 }
  m.customProgramCacheKey = () => (filtered ? 'root-aa' : 'tail')
  m.onBeforeCompile = (s) => {
    s.vertexShader =
      'attribute vec4 fibre; attribute vec3 wisp; varying vec3 axis; varying vec4 curl;\n' +
      s.vertexShader.replace(
        '#include <skinnormal_vertex>',
        `#include <skinnormal_vertex>
       vec3 direction=fibre.xyz;
       #ifdef USE_SKINNING
         direction=(skinMatrix*vec4(direction,0.)).xyz;
       #endif
       axis=normalMatrix*direction;
       curl=vec4(wisp,fibre.w);
      `
      )
    s.fragmentShader =
      'varying vec3 axis; varying vec4 curl;\n' +
      s.fragmentShader
        .replace(
          '#include <color_fragment>',
          `
        #include <color_fragment>
        float a=atan(curl.y,curl.x+.00005);
        float split=1.-smoothstep(.034,.62,fwidth(a));
        float march=curl.z*23.+curl.w*47.;
        float grain=.22*cos(17.*a+.46*sin(march))+.147*sin(34.*a+march*.24);
        float fibreColor=.994+split*grain;
        diffuseColor.rgb*=fibreColor;
      `
        )
        .replace(
          '#include <opaque_fragment>',
          `
        vec3 strandAxis=normalize(axis);
        vec3 spec=vec3(0.);
        #if NUM_DIR_LIGHTS > 0
        for(int i=0;i<NUM_DIR_LIGHTS;i++){
          vec3 lightDir=directionalLights[i].direction;
          vec3 halfWay=normalize(lightDir+normalize(vViewPosition));
          float s=dot(strandAxis,halfWay)+.044*(curl.w-.5);
          float dotL=max(.12,dot(lightDir,normal));
          vec3 bands=vec3(.015,.014,.018)*exp(-54.*(s-.128)*(s-.128))
              +vec3(.011,.006,.005)*exp(-23.*(s+.219)*(s+.219));
          spec+=bands*directionalLights[i].color*dotL;
        }
        #endif
        outgoingLight+=spec*fibreColor;
        #include <opaque_fragment>
      `
        )
    if (filtered) {
      // Project the tube radius onto the direction across the fibre. Expand
      // the rasterized silhouette just enough to catch subpixel coverage.
      // Leave depth and the original tube geometry intact for hidden strands.
      s.uniforms.viewHeight = m.userData.pixels
      s.vertexShader =
        'attribute vec4 brush; varying vec2 fibreBand; uniform float viewHeight;\n' +
        s.vertexShader.replace(
          '#include <project_vertex>',
          `#include <project_vertex>
        float px=.5*viewHeight*projectionMatrix[1][1]/max(.008,-mvPosition.z);
        vec3 along=(modelViewMatrix*vec4(fibre.xyz,0.)).xyz;
        vec2 across=vec2(-along.y,along.x)/max(.001,length(along.xy));
        vec4 radial=brush*.002;
        vec3 offset=(modelViewMatrix*vec4(radial.xyz,0.)).xyz;
        float halfWidth=max(radial.w*px,.001);
        float edge=dot(across,offset.xy)*px;
        float broad=edge*(1.+.8/halfWidth);
        gl_Position.xy+=across*((broad-edge)/px)*vec2(projectionMatrix[0][0],projectionMatrix[1][1]);
        fibreBand=vec2(broad,halfWidth);`
        )
      s.fragmentShader =
        'varying vec2 fibreBand;\n' +
        s.fragmentShader.replace(
          '#include <opaque_fragment>',
          `
        diffuseColor.a*=clamp(min(fibreBand.y+.5-abs(fibreBand.x),2.*fibreBand.y),0.,1.);
        #include <opaque_fragment>`
        )
    }
  }
  return m
}
