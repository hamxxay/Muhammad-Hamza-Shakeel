"use client"
import {useEffect,useRef} from 'react'
import {animate,stagger} from 'motion'
import Link from 'next/link'
import {profile} from '@/data/profile'
const names=['Work','About','Experience','Contact']
export default function Navigation(){
 const modal=useRef<HTMLDialogElement>(null)
 const toggle=useRef<HTMLButtonElement>(null)
 useEffect(()=>{
 const dialog=modal.current!
 const desktop=matchMedia('(min-width:761px)')
 const close=()=>{if(dialog.open)dialog.close()}
 desktop.addEventListener('change',close)
 window.addEventListener('popstate',close)
 return ()=>{desktop.removeEventListener('change',close);window.removeEventListener('popstate',close)}
 },[])
 function open(){
 const dialog=modal.current!
 dialog.showModal()
 toggle.current!.ariaExpanded="true"
 if(matchMedia('(prefers-reduced-motion: reduce)').matches)return
 animate(dialog,{clipPath:['inset(0 0 100% 0)','inset(0 0 0% 0)']},{duration:.36,ease:[.22,1,.36,1]})
 animate(dialog.querySelectorAll('a'),{opacity:[0,1],transform:['translateY(20px)','translateY(0px)']},{duration:.34,delay:stagger(.045,{startDelay:.1})})
 }
 function close(immediate=false){
 const dialog=modal.current!
 if(immediate||matchMedia('(prefers-reduced-motion: reduce)').matches){dialog.close();return}
 animate(dialog.querySelectorAll('a'),{opacity:0},{duration:.12,delay:stagger(.012,{from:'last'})})
 animate(dialog,{clipPath:'inset(0 0 100% 0)'},{duration:.28,ease:'easeIn'}).then(()=>dialog.close())
 }
 function links(mobile=false){
 return names.map(name=><Link key={name} href={'/#'+name.toLowerCase()} onClick={()=>{if(mobile)close(true)}}>{name}{name==='Contact'?' ↗':''}</Link>)
 }
 return <header className="shell">
 <Link href="/" className="logo">MHS<span>.</span></Link>
 <nav aria-label="Primary">{links()}</nav>
 <button className="burger" ref={toggle} aria-label="Toggle navigation" aria-expanded="false" aria-controls="links" onClick={open}><span/><span/></button>
 <dialog aria-label="Navigation" id="links" ref={modal} onCancel={e=>{e.preventDefault();close()}} onClose={()=>{toggle.current!.ariaExpanded='false'}}>
 <div className="shell"><button aria-label="Close navigation" className="burger" onClick={()=>close()}><span/><span/></button>
 <nav aria-label="Mobile">{links(true)}
 <a href={profile.github} onClick={()=>close(true)}>GitHub ↗</a>
 <a href={profile.linkedin} onClick={()=>close(true)}>LinkedIn ↗</a>
 <a download href="/documents/CV_Hamza.pdf" onClick={()=>close(true)}>Download CV ↓</a>
 </nav></div>
 </dialog></header>
}
