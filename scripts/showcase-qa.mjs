import {resolve} from 'node:path'
import {pathToFileURL} from 'node:url'
import assert from 'node:assert/strict'
export async function showcaseQA({open,checks}){
 for(const [label,w,h,touch] of [['wide',1450,940,false],['mobile',390,844,true],['small',320,640,true]]){
   const p=await open(w,h,touch)
   await p.goto(touch?'http://127.0.0.1:4173/showcase/index.html':pathToFileURL(resolve('index.html')).href)
   await p.evaluate(()=>document.fonts.ready)
   await p.waitForFunction(()=>document.querySelector('#mainImage')?.naturalWidth>0)
   const snap=async name=>p.screenshot({path:'.tools/showcase-'+name+'-'+label+'.jpg',type:'jpeg',quality:94})
   await snap('home')
   assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1))
   await p.locator('nav a').first().click()
   assert.ok((await p.locator('#list button').count())>0)
   await p.waitForTimeout(350)
   await snap('chapter')
   await p.locator('#strip button').nth(1).click()
   await p.locator('#zoom').click()
   await p.waitForFunction(()=>document.querySelector('dialog img').naturalWidth>0)
   await snap('zoom')
   await p.locator('dialog .prev').click()
   await p.locator('.close').click()
   const all=await p.evaluate(async()=>{
      const fail=[]
      for(const section of builds){
        for(const [file,description,old] of section.shots)
        for(const item of [file,old].filter(Boolean)){
           let img=new Image()
           img.src='gallery/'+(item.includes('/')?'':'v'+section.id+'/')+item+'.jpg'
           try{await img.decode()}catch{fail.push(item)}
        }
      }
      return fail
   })
   assert.deepEqual(all,[])
   if(w!==320){
      await p.locator('.play').click()
      await p.waitForFunction(()=>document.querySelector('#loading')?.hidden===true,null,{timeout:23000})
      assert.equal(await p.title(),'테헤란로 심야선')
   }
   await p.close()
 }
 checks.push('Local and hosted build journals, gallery, full screen, play link and all images')
}
