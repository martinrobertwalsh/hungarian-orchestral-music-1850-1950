import React,{useState} from 'react';
import {CardsCarousel,CarouselCard} from './CardsCarousel';
const GyulaMajorPost=React.lazy(()=>import('./GyulaMajorPost').then(module=>({default:module.GyulaMajorPost})));
export const TO_FOLLOW_ARTICLES:CarouselCard[]=[{id:'gyula-major',name:'Gyula Major',dates:'1858–1925',image:import.meta.env.BASE_URL+'assets/aistudio/gyula-major.webp',quote:'',notableWork:'Balaton, Op. 55 (1906)',category:'to-follow',tags:['Gyula Major','Balaton']}];
export function ToFollowTab(){const [selected,setSelected]=useState<string|null>(null);if(selected==='gyula-major')return <GyulaMajorPost/>;return <section className="w-full min-w-0"><CardsCarousel alphaIndexTitle="Sample Composers (A–Z)" cards={TO_FOLLOW_ARTICLES} centerControls showAlphaIndex onSelectCard={id=>{setSelected(id);window.scrollTo({top:document.getElementById('site-hero')?.offsetHeight??0,behavior:'smooth'});}}/></section>;}
