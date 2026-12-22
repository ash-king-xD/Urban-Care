import type { Handler } from '@netlify/functions';
import { demo, json, options, prisma } from './_lib';
const sample=[
 {id:'m1',name:'Maid / Housekeeper',description:'Reliable help with daily household cleaning and upkeep.',serviceType:'MONTHLY',basePrice:12000},
 {id:'m2',name:'Nanny / Babysitter',description:'Attentive childcare support for your family.',serviceType:'MONTHLY',basePrice:15000},
 {id:'m3',name:'Driver',description:'Experienced personal and family driving support.',serviceType:'MONTHLY',basePrice:18000},
 {id:'m4',name:'Caretaker',description:'Responsible property and household supervision.',serviceType:'MONTHLY',basePrice:14000},
 {id:'m5',name:'Security Guard',description:'Professional security support for homes and offices.',serviceType:'MONTHLY',basePrice:16000},
 {id:'r1',name:'Electrical Repair',description:'Troubleshooting, wiring and electrical fixture repair.',serviceType:'ONE_TIME',basePrice:800},
 {id:'r2',name:'Gas Stove Repair',description:'Inspection and repair of domestic gas stoves.',serviceType:'ONE_TIME',basePrice:700},
 {id:'r3',name:'Pest Control',description:'Targeted pest inspection and treatment.',serviceType:'ONE_TIME',basePrice:1500},
 {id:'r4',name:'Locksmith',description:'Lock repair, replacement and emergency assistance.',serviceType:'ONE_TIME',basePrice:600},
 {id:'r5',name:'Home Maintenance',description:'General household maintenance and small repairs.',serviceType:'ONE_TIME',basePrice:1000}
];
export const handler:Handler=async(event)=>{if(event.httpMethod==='OPTIONS')return options();if(event.httpMethod!=='GET')return json(405,{error:'Method not allowed'});try{const items=demo?sample:await prisma.service.findMany({where:{active:true},orderBy:{name:'asc'}});return json(200,{services:items,mode:demo?'demo':'live'});}catch{return json(500,{error:'Unable to load services'});}};
