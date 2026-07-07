'use client';
import { useEffect, useMemo, useState } from 'react';
import { Calendar, Heart, Menu, Minus, Plus, ShoppingBag, Trash2, UserCog, X } from 'lucide-react';

type Product = { id:number; nome:string; categoria:string; preco:number; descricao:string; img:string; destaque?:boolean };
type CartItem = Product & { qtd:number };

const baseProducts: Product[] = [
  { id:1, nome:'Buquê de Rosas Vermelhas', categoria:'Buquês', preco:189, descricao:'12 rosas vermelhas selecionadas, acabamento premium e cartão personalizado.', img:'https://images.unsplash.com/photo-1518895949257-7621c3c786d7?q=80&w=900&auto=format&fit=crop', destaque:true },
  { id:2, nome:'Arranjo Flores do Campo', categoria:'Arranjos', preco:145, descricao:'Mix delicado de flores coloridas em vaso rústico. Leve, romântico e alegre.', img:'https://images.unsplash.com/photo-1526047932273-341f2a7631f9?q=80&w=900&auto=format&fit=crop', destaque:true },
  { id:3, nome:'Cesta Floral Especial', categoria:'Cestas', preco:265, descricao:'Flores mistas premium com chocolates e itens especiais para presentear.', img:'https://images.unsplash.com/photo-1627308595229-7830a5c91f9f?q=80&w=900&auto=format&fit=crop', destaque:true },
  { id:4, nome:'Orquídea em Vaso', categoria:'Orquídeas', preco:220, descricao:'Orquídea phalaenopsis em vaso elegante. Sofisticação para qualquer ocasião.', img:'https://images.unsplash.com/photo-1561181286-d3fee7d55364?q=80&w=900&auto=format&fit=crop', destaque:true },
  { id:5, nome:'Buquê Amor Suave', categoria:'Buquês', preco:168, descricao:'Flores em tons rosados, ideal para aniversários, pedidos e datas românticas.', img:'https://images.unsplash.com/photo-1563241527-3004b7be0ffd?q=80&w=900&auto=format&fit=crop' },
  { id:6, nome:'Ramalhete Elegance', categoria:'Buquês', preco:198, descricao:'Composição refinada com folhagens nobres e embalagem sofisticada.', img:'https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=900&auto=format&fit=crop' },
  { id:7, nome:'Cesta Café com Flores', categoria:'Cestas', preco:295, descricao:'Cesta afetiva com flores, café, doces e cartão para uma surpresa completa.', img:'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?q=80&w=900&auto=format&fit=crop' },
  { id:8, nome:'Presente Amor Eterno', categoria:'Presentes', preco:129, descricao:'Opção especial com flor, mimo e mensagem personalizada.', img:'https://images.unsplash.com/photo-1513201099705-a9746e1e201f?q=80&w=900&auto=format&fit=crop' },
];

const money = (v:number) => v.toLocaleString('pt-BR', { style:'currency', currency:'BRL' });
const whatsapp = '5599999999999';

export default function Home(){
  const [products,setProducts] = useState<Product[]>(baseProducts);
  const [cat,setCat] = useState('Todos');
  const [cart,setCart] = useState<CartItem[]>([]);
  const [openCart,setOpenCart] = useState(false);
  const [openAdmin,setOpenAdmin] = useState(false);
  const [logged,setLogged] = useState(false);
  const [form,setForm] = useState({nome:'',categoria:'Buquês',preco:'',descricao:'',img:''});

  useEffect(()=>{ const p = localStorage.getItem('amor-eterno-produtos'); const c = localStorage.getItem('amor-eterno-carrinho'); if(p) setProducts(JSON.parse(p)); if(c) setCart(JSON.parse(c)); },[]);
  useEffect(()=>{ localStorage.setItem('amor-eterno-carrinho', JSON.stringify(cart)); },[cart]);
  useEffect(()=>{ localStorage.setItem('amor-eterno-produtos', JSON.stringify(products)); },[products]);

  const cats = ['Todos', ...Array.from(new Set(products.map(p=>p.categoria)))];
  const filtered = cat==='Todos'?products:products.filter(p=>p.categoria===cat);
  const total = cart.reduce((s,i)=>s+i.preco*i.qtd,0);
  const qtd = cart.reduce((s,i)=>s+i.qtd,0);

  function add(p:Product){ setCart(prev=>{ const item=prev.find(i=>i.id===p.id); if(item) return prev.map(i=>i.id===p.id?{...i,qtd:i.qtd+1}:i); return [...prev,{...p,qtd:1}]; }); setOpenCart(true); }
  function update(id:number,delta:number){ setCart(prev=>prev.map(i=>i.id===id?{...i,qtd:Math.max(1,i.qtd+delta)}:i)); }
  function remove(id:number){ setCart(prev=>prev.filter(i=>i.id!==id)); }
  function finish(){ const text = encodeURIComponent(`Olá! Quero fazer um pedido na Amor Eterno:%0A%0A${cart.map(i=>`${i.qtd}x ${i.nome} - ${money(i.preco*i.qtd)}`).join('%0A')}%0A%0ATotal: ${money(total)}%0A%0AQuero agendar a entrega.`); window.open(`https://wa.me/${whatsapp}?text=${text}`,'_blank'); }
  function login(){ const pass = prompt('Digite a senha do painel:'); if(pass==='1234') setLogged(true); else alert('Senha incorreta. Senha inicial: 1234'); }
  function saveProduct(e:React.FormEvent){ e.preventDefault(); if(!form.nome||!form.preco) return alert('Preencha nome e preço.'); setProducts(prev=>[{id:Date.now(),nome:form.nome,categoria:form.categoria,preco:Number(form.preco),descricao:form.descricao,img:form.img||'https://images.unsplash.com/photo-1526047932273-341f2a7631f9?q=80&w=900&auto=format&fit=crop'},...prev]); setForm({nome:'',categoria:'Buquês',preco:'',descricao:'',img:''}); alert('Produto cadastrado!'); }

  return <>
    <header className="topbar"><div className="container nav"><a className="brand" href="#inicio"><img src="/logo-amor-eterno.png"/><span>Amor Eterno</span></a><nav className="menu"><a href="#catalogo">Catálogo</a><a href="#agendamento">Agendamentos</a><a href="#como-funciona">Como Funciona</a><a href="#contato">Contato</a></nav><div className="actions"><button className="iconBtn" onClick={()=>setOpenAdmin(true)} title="Admin"><UserCog size={19}/></button><button className="iconBtn" onClick={()=>setOpenCart(true)}><ShoppingBag size={19}/>{qtd>0&&<span className="badge">{qtd}</span>}</button><a className="btn" href="#agendamento"><Calendar size={16}/> Agendar</a><button className="iconBtn mobile"><Menu size={19}/></button></div></div></header>

    <main id="inicio">
      <section className="hero"><div className="container heroGrid"><div><div className="eyebrow">Floricultura premium</div><h1>Mais que flores, histórias de amor.</h1><p>Buquês, orquídeas, cestas e presentes criados com cuidado para transformar momentos especiais em memórias inesquecíveis.</p><div className="heroBtns"><a className="btn" href="#catalogo">Comprar agora</a><a className="btn outline" href={`https://wa.me/${whatsapp}`} target="_blank">Falar no WhatsApp</a></div></div><div className="heroCard"><img className="logoCircle" src="/logo-amor-eterno.png"/><div className="floating"><strong>Entrega agendada</strong><span>com carinho e pontualidade</span></div></div></div></section>

      <section id="catalogo" className="section"><div className="container"><div className="sectionHead"><div className="eyebrow">Nossos arranjos</div><h2>Catálogo</h2><p>Cada arranjo é feito com dedicação para tornar o seu momento inesquecível.</p></div><div className="cats">{cats.map(c=><button key={c} className={`cat ${cat===c?'active':''}`} onClick={()=>setCat(c)}>{c}</button>)}</div><div className="grid">{filtered.map(p=><article className="card" key={p.id}><img src={p.img}/><div className="cardBody"><h3>{p.nome}</h3><p className="desc">{p.descricao}</p><div className="row"><div className="price">{money(p.preco)}</div><button className="iconBtn" title="Favoritar"><Heart size={18}/></button></div><button className="smallBtn" onClick={()=>add(p)}>Adicionar</button></div></article>)}</div></div></section>

      <section className="about"><div className="container section aboutGrid"><div className="aboutBox"><div className="eyebrow">Sobre nós</div><h2 className="serif">Amor Eterno Floricultura</h2><p>Uma marca criada para celebrar sentimentos. Trabalhamos com flores selecionadas, acabamento elegante e atendimento próximo, para que cada presente carregue cuidado do início ao fim.</p></div><div className="features"><div className="feature"><b>Flores selecionadas</b><p>Arranjos frescos e composição harmoniosa.</p></div><div className="feature"><b>Cartão personalizado</b><p>Sua mensagem entregue com delicadeza.</p></div><div className="feature"><b>Atendimento humano</b><p>Compra rápida pelo site ou WhatsApp.</p></div></div></div></section>

      <section id="como-funciona" className="section"><div className="container"><div className="sectionHead"><div className="eyebrow">Simples e elegante</div><h2>Como funciona</h2></div><div className="steps"><div className="step"><span>1</span><h3>Escolha</h3><p>Selecione o buquê, cesta ou presente.</p></div><div className="step"><span>2</span><h3>Personalize</h3><p>Informe mensagem, data e horário.</p></div><div className="step"><span>3</span><h3>Confirme</h3><p>Finalize pelo WhatsApp ou pagamento combinado.</p></div><div className="step"><span>4</span><h3>Receba</h3><p>Entregamos com carinho no momento certo.</p></div></div></div></section>

      <section id="agendamento" className="contact section"><div className="container contactGrid"><div><div className="eyebrow">Agendamento</div><h2 className="serif">Reserve sua entrega especial</h2><p>Preencha os dados e envie o pedido direto para o WhatsApp da floricultura.</p></div><form className="form" onSubmit={(e)=>{e.preventDefault(); const data=new FormData(e.currentTarget); const msg=encodeURIComponent(`Olá! Quero agendar uma entrega:%0ANome: ${data.get('nome')}%0AData: ${data.get('data')}%0AHorário: ${data.get('hora')}%0AMensagem do cartão: ${data.get('msg')}`); window.open(`https://wa.me/${whatsapp}?text=${msg}`,'_blank')}}><input name="nome" placeholder="Seu nome" required/><input name="data" type="date" required/><input name="hora" type="time" required/><textarea name="msg" placeholder="Mensagem do cartão" rows={4}/><button className="btn" type="submit">Enviar agendamento</button></form></div></section>

      <section id="contato" className="section"><div className="container sectionHead"><div className="eyebrow">Contato</div><h2>Fale com a Amor Eterno</h2><p>WhatsApp: edite o número no arquivo <b>app/page.tsx</b>. Instagram, endereço e formas de pagamento podem ser ajustados no código.</p><br/><a className="btn" target="_blank" href={`https://wa.me/${whatsapp}`}>Abrir WhatsApp</a></div></section>
    </main>

    <footer className="footer"><div className="container"><b>Amor Eterno Floricultura</b><span>© 2026 — Mais que flores, histórias de amor.</span></div></footer>

    <div className={`overlay ${openCart||openAdmin?'open':''}`} onClick={()=>{setOpenCart(false);setOpenAdmin(false)}} />
    <aside className={`drawer ${openCart?'open':''}`}><div className="row"><h2 className="serif">Carrinho</h2><button className="iconBtn" onClick={()=>setOpenCart(false)}><X size={18}/></button></div>{cart.length===0?<p>Seu carrinho está vazio.</p>:cart.map(i=><div className="cartItem" key={i.id}><img src={i.img}/><div style={{flex:1}}><b>{i.nome}</b><p>{money(i.preco)}</p><div className="row"><button className="iconBtn" onClick={()=>update(i.id,-1)}><Minus size={14}/></button><span>{i.qtd}</span><button className="iconBtn" onClick={()=>update(i.id,1)}><Plus size={14}/></button><button className="iconBtn" onClick={()=>remove(i.id)}><Trash2 size={14}/></button></div></div></div>)}<h3>Total: {money(total)}</h3><button className="btn" style={{width:'100%'}} disabled={!cart.length} onClick={finish}>Finalizar pelo WhatsApp</button></aside>

    <aside className={`drawer ${openAdmin?'open':''}`}><div className="row"><h2 className="serif">Painel Admin</h2><button className="iconBtn" onClick={()=>setOpenAdmin(false)}><X size={18}/></button></div>{!logged?<><p>Senha inicial: <b>1234</b></p><button className="btn" onClick={login}>Entrar</button></>:<div className="admin"><h3>Cadastrar produto</h3><form onSubmit={saveProduct}><input placeholder="Nome do produto" value={form.nome} onChange={e=>setForm({...form,nome:e.target.value})}/><select value={form.categoria} onChange={e=>setForm({...form,categoria:e.target.value})}><option>Buquês</option><option>Arranjos</option><option>Cestas</option><option>Orquídeas</option><option>Presentes</option></select><input placeholder="Preço" type="number" value={form.preco} onChange={e=>setForm({...form,preco:e.target.value})}/><input placeholder="URL da imagem" value={form.img} onChange={e=>setForm({...form,img:e.target.value})}/><textarea placeholder="Descrição" value={form.descricao} onChange={e=>setForm({...form,descricao:e.target.value})}/><button className="btn" type="submit">Salvar produto</button></form><br/><button className="btn outline" onClick={()=>{localStorage.removeItem('amor-eterno-produtos');setProducts(baseProducts)}}>Restaurar produtos iniciais</button></div>}</aside>
  </>;
}
