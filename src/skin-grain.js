// Rest-space noise shared by the jaw and throat. No additional texture fetch.
export const skinGrain = `
 float cellhash(vec2 p) {
   vec3 q=fract(p.xyx*vec3(.1073,.1031,.0973));
   q+=dot(q,q.yzx+37.49);
   return fract((q.x+q.y)*q.z);
 }
 float pore(vec2 uv){
   vec2 p=floor(uv);
   vec2 f=fract(uv);
   f=f*f*(3.-2.*f);
   return mix(mix(cellhash(p),cellhash(p+vec2(1.,0.)),f.x),
     mix(cellhash(p+vec2(0.,1.)),cellhash(p+vec2(1.)),f.x),f.y);
 }
`

// Approximate one broad cheek plane at the scan boundary. Evaluate in the
// same head space on both meshes so cut triangles cannot cast a second edge.
export const jawBlend = `
 uniform mat3 normalMatrix;
 vec3 mandible(vec3 lit,vec3 rest,float strength){
   float y=rest.y;
   vec3 axis=normalize(vec3(rest.x*.014, min(.18,(y-1615.)*.013), (rest.z-33.)*.011));
   vec3 n=normalMatrix*axis;
   float scatter=.58+.22*n.z+.08*n.x+.095*n.y;
   float warm=smoothstep(1551.,1632.,y);
   vec3 color=mix(vec3(.428,.216,.164),vec3(.71,.402,.287),warm);
   vec2 st=rest.xy+rest.zz*vec2(.181,.266);
   float grain=(pore(st*1.38)-.5)*.145+(pore(st*.67)-.5)*.06;
   return mix(lit,color*(scatter+grain),strength);
 }
`
