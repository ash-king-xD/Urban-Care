import { PrismaClient, Role } from '@prisma/client';
import { SignJWT, jwtVerify } from 'jose';
import { parse, serialize } from 'cookie';
import type { HandlerEvent, HandlerResponse } from '@netlify/functions';

const globalForPrisma = globalThis as unknown as { prisma?: PrismaClient };
export const prisma = globalForPrisma.prisma ?? new PrismaClient();
if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = prisma;
export const demo = process.env.DEMO_MODE !== 'false';
const secret = new TextEncoder().encode(process.env.JWT_SECRET || 'development-only-secret-change-before-deploy-000000');
export const json = (statusCode:number, body:unknown, extra:Record<string,string>={}) : HandlerResponse => ({statusCode,headers:{'Content-Type':'application/json','Access-Control-Allow-Origin':process.env.URL || '*','Access-Control-Allow-Credentials':'true',...extra},body:JSON.stringify(body)});
export const methodNotAllowed = () => json(405,{error:'Method not allowed'});
export const bodyOf = (event:HandlerEvent) => { try { return JSON.parse(event.body || '{}'); } catch { return {}; } };
export async function issueCookie(user:{id:string;role:Role}) {
 const token=await new SignJWT({sub:user.id,role:user.role}).setProtectedHeader({alg:'HS256'}).setIssuedAt().setExpirationTime('7d').sign(secret);
 return serialize('urban_care_session',token,{httpOnly:true,secure:process.env.NODE_ENV==='production',sameSite:'lax',path:'/',maxAge:60*60*24*7});
}
export async function currentUser(event:HandlerEvent) {
 const token=parse(event.headers.cookie || '').urban_care_session;
 if(!token) return null;
 try { const {payload}=await jwtVerify(token,secret); return {id:String(payload.sub),role:payload.role as Role}; } catch { return null; }
}
export async function requireRole(event:HandlerEvent, roles:Role[]) {
 const user=await currentUser(event);
 if(!user || !roles.includes(user.role)) return null;
 return user;
}
export const options = () => ({statusCode:204,headers:{'Access-Control-Allow-Origin':process.env.URL || '*','Access-Control-Allow-Credentials':'true','Access-Control-Allow-Headers':'Content-Type','Access-Control-Allow-Methods':'GET,POST,PATCH,OPTIONS'}});
