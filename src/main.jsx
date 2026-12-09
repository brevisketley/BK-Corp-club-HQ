import React,{useState,useEffect} from 'react';
import{createRoot}from'react-dom/client';
import{LayoutDashboard,FolderKanban,Building2,Users,Workflow,Zap,Activity,Gauge,ShieldCheck,Command,Check,BriefcaseBusiness,ClipboardList,ArrowUpRight,Bot,Search,Network}from'lucide-react';
import {BrowserRouter,Routes,Route,Navigate,useNavigate,Link as RouterLink,useParams} from 'react-router-dom';
import Tasks from './Tasks';
import Workflows from './Workflows';
import Overview from './Overview';
import Audit from './Audit';
import Performance from './Performance';
import Integrations from './Integrations';
import Departments from './Departments';
import Agents from './Agents';
import Capabilities from './Capabilities';
import {dataApi,recordActivity} from './dataApi';
import './style.css';
import { createAuthClient } from '@neondatabase/auth';
import { BetterAuthReactAdapter } from '@neondatabase/auth/react/adapters';
import { NeonAuthUIProvider, AuthView } from '@neondatabase/auth/react/ui';
import '@neondatabase/auth/ui/css';
const authClient=createAuthClient(import.meta.env.VITE_NEON_AUTH_URL,{adapter:BetterAuthReactAdapter()});

const projects=[
['ea-marketing','EA Marketing & Sales','Revenue','MQL5 product marketing, content distribution and sales growth.','YouTube · TikTok · MQL5'],
['saas-licensing','EA SaaS Licensing','Products','Independent customer licensing product. Separate identity, database and deployment.','Separate platform'],
['ai-nft','AI NFT','Products','AI and NFT venture development.',''],
['autonomon','Autonomon','AI & Automation','Independent autonomous-agent project with its own runtime and permissions.','Render'],
['revenue-engine','BK Revenue Engine','Revenue','Revenue operations, offers, pipeline and cash-generation systems.','Render'],
['cash-ecosystem','BK Cash Ecosystem','Revenue','Commercial assets and cash ecosystem.','Render'],
['capital-intelligence','Capital Intelligence','Finance','Capital intelligence and financial analysis.','Render'],
['review-system','Automatic Review System','Products','Managed customer feedback and review platform.','Kapso · Base44'],
['website-services','Website Development Services','Client Services','Website acquisition, delivery, hosting and maintenance.','Wix · Render'],
['youtube-growth','YouTube Growth','Marketing','Faceless content production, publishing and channel growth.','YouTube · Composio'],
['agent-hq','Agent HQ & Orchestration','Technology','Agent registry, task routing, handoffs, approvals and verified execution.','ChatGPT · GitHub'],
['client-operations','Client Operations','Client Services','Client workspaces, delivery, service quality and retention.','']
];
const floors=['Customer Service','Marketing','Sales','Research & Intelligence','Creative & Content','Technology & Automation','Client Operations','Finance & Commercial'];
const agents=[['Spruce','COO','Leadership'],['Hannes','Agent Manager / Orchestrator','Leadership'],['Marketing Strategist','Marketing','Marketing'],['SEO Specialist','Marketing','Marketing'],['Social Media Strategist','Marketing','Marketing'],['Content Creator','Creative','Creative & Content'],['Sales Outbound Strategist','Sales','Sales'],['Lead Generation Strategist','Sales','Sales'],['Pipeline Analyst','Sales','Sales'],['Research Specialist','Research','Research & Intelligence'],['Backend Architect','Technology','Technology & Automation'],['Frontend Developer','Technology','Technology & Automation'],['DevOps Automator','Technology','Technology & Automation'],['QA / Test Automation Engineer','Technology','Technology & Automation'],['Customer Success Specialist','Customer Service','Customer Service'],['Senior Project Manager','Client Operations','Client Operations'],['Finance Analyst','Finance','Finance & Commercial']];
function App(){
const [active,setActive]=useState(()=>{try{return JSON.parse(localStorage.getItem('bkhq-projects')||'["ea-marketing","revenue-engine","cash-ecosystem","youtube-growth","agent-hq"]')}catch{return ['ea-marketing','revenue-engine','cash-ecosystem','youtube-growth','agent-hq']}});const [portfolioStatus,setPortfolioStatus]=useState('synced');
useEffect(()=>{let live=true;(async()=>{try{const rows=await dataApi(authClient,'hq_owner_settings?select=active_project_ids&owner_email=eq.brevisketley%40gmail.com&limit=1');if(live&&rows?.[0]?.active_project_ids){setActive(rows[0].active_project_ids);localStorage.setItem('bkhq-projects',JSON.stringify(rows[0].active_project_ids));setPortfolioStatus('synced');}}catch(e){console.error('HQ portfolio sync unavailable',e);setPortfolioStatus('database unavailable');}})();return()=>{live=false}},[]);
const [view,setView]=useState('Overview'),[q,setQ]=useState(''),[group,setGroup]=useState('All');
const selected=projects.filter(p=>active.includes(p[0]));
function toggle(id){const n=active.includes(id)?active.filter(x=>x!==id):active.concat(id);setActive(n);localStorage.setItem('bkhq-projects',JSON.stringify(n));setPortfolioStatus('saving');(async()=>{try{await dataApi(authClient,'hq_owner_settings?owner_email=eq.brevisketley%40gmail.com',{method:'PATCH',body:{active_project_ids:n,updated_at:new Date().toISOString()},prefer:'return=representation'});await recordActivity(authClient,'portfolio_updated','portfolio','owner',{activeProjectIds:n});setPortfolioStatus('saved');}catch(e){console.error(e);setPortfolioStatus('save failed');}})();}
const nav=[['Overview',LayoutDashboard],['Projects',FolderKanban],['Departments',Building2],['Capability Map',Network],['Agents',Users],['Tasks',ClipboardList],['Workflows',Workflow],['Integrations',Zap],['Activity & Audit',Activity],['Performance',Gauge]];
return <div className="shell"><aside className="side"><div className="brand"><b>BK</b><span><strong>BK CORP CLUB</strong><small>HEADQUARTERS</small></span></div><label>COMMAND CENTRE</label>{nav.map(([n,I])=><button className={view===n?'nav active':'nav'} onClick={()=>setView(n)}><I size={17}/>{n}</button>)}<div className="sidefoot"><ShieldCheck size={15}/> Platform separation enforced</div></aside><main><header><span>BK HQ　/　{view}</span><small><i/> Owner-only HQ control</small></header><section>
{view==='Overview'&&<Overview authClient={authClient} projects={selected} onNavigate={setView}/>}
{view==='Projects'&&<><label>PORTFOLIO MANAGEMENT</label><h1>Project control</h1><p className="muted">Activate or deactivate ventures in the HQ portfolio. Changes are persisted to the dedicated HQ database.</p><div className="toolbar"><div className="search"><Search size={16}/><input value={q} onChange={e=>setQ(e.target.value)} placeholder="Search projects"/></div><select value={group} onChange={e=>setGroup(e.target.value)}>{['All',...new Set(projects.map(p=>p[2]))].map(g=><option>{g}</option>)}</select><small>{active.length} selected · {portfolioStatus}</small></div><div className="cards">{projects.filter(p=>(group==='All'||p[2]===group)&&p[1].toLowerCase().includes(q.toLowerCase())).map(p=><Project p={p} chosen={active.includes(p[0])} onToggle={toggle}/>)}</div></>}
{view==='Departments'&&<Departments authClient={authClient}/>}
{view==='Agents'&&<Agents authClient={authClient}/>}
{view==='Capability Map'&&<Capabilities/>}
{view==='Integrations'&&<Integrations authClient={authClient}/>}
{view==='Tasks'&&<Tasks authClient={authClient}/>}{view==='Workflows'&&<Workflows authClient={authClient}/>}{view==='Activity & Audit'&&<Audit authClient={authClient}/>}{view==='Performance'&&<Performance authClient={authClient}/>} {false&&<div className="empty"><Command size={36}/><label>HQ MODULE</label><h1>{view}</h1><p>This module is scaffolded in the HQ command centre. Its live data, execution controls and audit history must be connected to the isolated HQ service before it can be marked operational.</p></div>}
<footer>BK CORP CLUB HQ · Independent operating platform · EA SaaS Licensing remains separate</footer>
</section></main></div>}
function Project({p,chosen,onToggle}){return <article className={chosen?'project chosen':'project'}><div className="projecttop"><BriefcaseBusiness size={18}/><button className={chosen?'tick on':'tick'} onClick={()=>onToggle(p[0])}>{chosen?<Check size={14}/>:''}</button></div><label>{p[2].toUpperCase()}</label><h3>{p[1]}</h3><p>{p[3]}</p><small>{p[4]||'No integrations configured'}</small></article>}
function AuthenticatedRoot(){const {data,isPending}=authClient.useSession();if(isPending)return <div className="auth-shell"><div className="auth-card">Securing BK HQ session…</div></div>;if(!data?.user)return <Navigate to="/auth/sign-in" replace/>;if(data.user.email!=='brevisketley@gmail.com')return <div className="auth-shell"><div className="auth-card"><h1>Access restricted</h1><p>This account is not authorized as the HQ owner.</p><button onClick={()=>authClient.signOut()}>Sign out</button></div></div>;return <><div className="session-bar"><span>OWNER SESSION · {data.user.email}</span><button onClick={()=>authClient.signOut()}>Sign out</button></div><App/></>}
function AuthPage(){const {pathname}=useParams();return <div className="auth-shell"><div className="auth-brand">BK CORP CLUB <span>HEADQUARTERS</span></div><div className="auth-card"><label>OWNER ACCESS</label><p>First-time access: use “Forgot password?” to establish your owner password. Complete the email verification step to unlock the HQ workspace.</p><AuthView pathname={pathname}/></div></div>}
function AuthProviderShell(){const navigate=useNavigate();function AuthLink({href,...props}){return <RouterLink to={href} {...props}/>;}return <NeonAuthUIProvider authClient={authClient} emailOTP navigate={navigate} replace={path=>navigate(path,{replace:true})} onSessionChange={()=>{}} Link={AuthLink}><Routes><Route path="/" element={<AuthenticatedRoot/>}/><Route path="/auth/:pathname" element={<AuthPage/>}/><Route path="*" element={<Navigate to="/" replace/>}/></Routes></NeonAuthUIProvider>}
function Root(){return <BrowserRouter><AuthProviderShell/></BrowserRouter>}
createRoot(document.getElementById('root')).render(<Root/>);
