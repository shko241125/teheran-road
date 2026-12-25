export const vert = `
varying vec3 P;
varying vec2 U;
void main(){P=(modelMatrix*vec4(position,1.)).xyz;U=uv;
 gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);}
`
export const finish = `
 gl_FragColor=vec4(pow(max(col,vec3(0.)),vec3(2.2)),1.);
 #include <colorspace_fragment>
}`
export const noise = `
float H(vec2 p){vec3 p3=fract(vec3(p.xyx)*.1031);p3+=dot(p3,p3.yzx+33.33);return fract((p3.x+p3.y)*p3.z);}
float noise2(vec2 p){vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f);
return mix(mix(H(i),H(i+vec2(1,0)),f.x),mix(H(i+vec2(0,1)),H(i+1.),f.x),f.y);}
`
