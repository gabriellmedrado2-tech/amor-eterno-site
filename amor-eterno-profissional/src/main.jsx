import React, { useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { CalendarDays, ShoppingBag, Trash2, Plus, Minus, Menu, X, Instagram, MessageCircle, Lock, Save, Flower2 } from 'lucide-react';
import './styles.css';

const brand = {
  name: 'Amor Eterno',
  slogan: 'Mais que flores, histórias de amor',
  whatsapp: '5599999999999',
  instagram: 'https://instagram.com/',
  pix: 'seupix@email.com',
  address: 'Palmas - TO'
};

const initialProducts = [
  { id: 1, name: 'Buquê de Rosas Vermelhas', category: 'Buquês', price: 189, image: 'https://images.unsplash.com/photo-1518895949257-7621c3c786d7?auto=format&fit=crop&w=900&q=80', description: '12 rosas vermelhas selecionadas, embalagem premium e acabamento delicado.' },
  { id: 2, name: 'Arranjo Flores do Campo', category: 'Arranjos', price: 145, image: 'https://images.unsplash.com/photo-1526047932273-341f2a7631f9?auto=format&fit=crop&w=900&q=80', description: 'Mix de flores silvestres coloridas em vaso rústico. Leve, alegre e encantador.' },
  { id: 3, name: 'Cesta Floral Especial', category: 'Cestas', price: 265, image: 'https://images.unsplash.com/photo-1607344645866-009c7d8ad1cc?auto=format&fit=crop&w=900&q=80', description: 'Flores mistas premium combinadas com chocolates artesanais selecionados.' },
  { id: 4, name: 'Orquídea em Vaso', category: 'Orquídeas', price: 220, image: 'https://images.unsplash.com/photo-1525310072745-f49212b5ac6d?auto=format&fit=crop&w=900&q=80', description: 'Orquídea elegante em vaso de cerâmica. Sofisticação para presentear.' },
  { id: 5, name: 'Buquê Amor Suave', category: 'Buquês', price: 175, image: 'https://images.unsplash.com/photo-1468327768560-75b778cbb551?auto=format&fit=crop&w=900&q=80', description: 'Composição romântica em tons claros, perfeita para datas especiais.' },
  { id: 6, name: 'Box Luxo de Flores', category: 'Presentes', price: 299, image: 'https://images.unsplash.com/photo-1518709779341-56cf4535e94b?auto=format&fit=crop&w=900&q=80', description: 'Caixa premium com flores nobres e acabamento personalizado.' }
];

function money(v){ return v.toLocaleString('pt-BR',{style:'currency',currency:'BRL'}); }
function loadProducts(){ try { return JSON.parse(localStorage.getItem('amorProdutos')) || initialProducts; } catch { return initialProducts; } }
function saveProducts(products){ localStorage.setItem('amorProdutos', JSON.stringify(products)); }

function Logo(){ return <a className="logo" href="#inicio"><span className="logo-mark"><Flower2 size={34}/></span><span>{brand.name}</span></a>; }

function App(){
  const [products,setProducts] = useState(loadProducts);
  const [cart,setCart] = useState([]);
  const [mobile,setMobile] = useState(false);
  const [admin,setAdmin] = useState(false);
  const [auth,setAuth] = useState(false);
  const [filter,setFilter] = useState('Todos');
  const cats = ['Todos',...new Set(products.map(p=>p.category))];
  const visible = filter==='Todos'?products:products.filter(p=>p.category===filter);
  const total = useMemo(()=>cart.reduce((s,i)=>s+i.price*i.qty,0),[cart]);

  function add(p){ setCart(c=>{const ex=c.find(i=>i.id===p.id); return ex?c.map(i=>i.id===p.id?{...i,qty:i.qty+1}:i):[...c,{...p,qty:1}]}); }
  function change(id,delta){ setCart(c=>c.map(i=>i.id===id?{...i,qty:Math.max(1,i.qty+delta)}:i)); }
  function remove(id){ setCart(c=>c.filter(i=>i.id!==id)); }
  function whatsapp(){
    const itens = cart.map(i=>`• ${i.qty}x ${i.name} - ${money(i.price*i.qty)}`).join('%0A');
    const msg = `Olá! Quero fazer um pedido na Amor Eterno:%0A%0A${itens}%0A%0ATotal: ${money(total)}%0A%0AForma de pagamento: Pix/Cartão%0AEndereço de entrega:`;
    window.open(`https://wa.me/${brand.whatsapp}?text=${msg}`,'_blank');
  }
  function updateProducts(next){ setProducts(next); saveProducts(next); }

  return <>
    <header className="topbar">
      <Logo />
      <nav className={mobile?'open':''}>
        <a href="#catalogo">Catálogo</a><a href="#agendamento">Agendamentos</a><a href="#funciona">Como Funciona</a><a href="#contato">Contato</a>
        <button className="iconBtn" onClick={()=>setAdmin(true)} title="Admin"><Lock size={18}/></button>
        <a className="button" href="#agendamento"><CalendarDays size={17}/>Agendar</a>
      </nav>
      <button className="menu" onClick={()=>setMobile(!mobile)}>{mobile?<X/>:<Menu/>}</button>
    </header>

    <main id="inicio">
      <section className="hero">
        <div className="eyebrow">Floricultura premium</div>
        <h1>Flores para transformar momentos em memórias eternas.</h1>
        <p>{brand.slogan}. Buquês, arranjos, cestas e orquídeas com acabamento sofisticado.</p>
        <div className="hero-actions"><a className="button large" href="#catalogo">Ver catálogo</a><a className="outline" href={`https://wa.me/${brand.whatsapp}`}>Falar no WhatsApp</a></div>
      </section>

      <section id="catalogo" className="catalog">
        <div className="section-title"><span>Nossos arranjos</span><h2>Catálogo</h2><p>Cada arranjo criado com cuidado e dedicação para tornar o seu momento inesquecível.</p></div>
        <div className="filters">{cats.map(c=><button key={c} className={filter===c?'active':''} onClick={()=>setFilter(c)}>{c}</button>)}</div>
        <div className="grid">{visible.map(p=><article className="card" key={p.id}><img src={p.image}/><div className="card-body"><small>{p.category}</small><h3>{p.name}</h3><p>{p.description}</p><div className="price-row"><strong>{money(p.price)}</strong><button onClick={()=>add(p)}><ShoppingBag size={16}/>Adicionar</button></div></div></article>)}</div>
      </section>

      <section id="funciona" className="steps"><div><span>Como funciona</span><h2>Simples, bonito e rápido</h2></div><div className="step-grid"><div><b>01</b><h3>Escolha o produto</h3><p>Selecione no catálogo e adicione ao carrinho.</p></div><div><b>02</b><h3>Agende a entrega</h3><p>Informe data, horário e endereço pelo WhatsApp.</p></div><div><b>03</b><h3>Finalize o pagamento</h3><p>Pagamento por Pix, dinheiro ou cartão, conforme sua preferência.</p></div></div></section>

      <section id="agendamento" className="booking"><div><span>Agendamentos</span><h2>Quer encomendar algo especial?</h2><p>Monte seu pedido e fale com a equipe para confirmar disponibilidade, entrega e personalização.</p></div><a className="button large" href={`https://wa.me/${brand.whatsapp}?text=Olá! Quero agendar uma encomenda na Amor Eterno.`}><MessageCircle/>Agendar pelo WhatsApp</a></section>

      <section className="cart"><div className="cart-header"><h2>Carrinho</h2><span>{cart.length} item(ns)</span></div>{cart.length===0?<p className="empty">Seu carrinho está vazio.</p>:<>{cart.map(i=><div className="cart-item" key={i.id}><img src={i.image}/><div><b>{i.name}</b><span>{money(i.price)}</span></div><div className="qty"><button onClick={()=>change(i.id,-1)}><Minus size={14}/></button>{i.qty}<button onClick={()=>change(i.id,1)}><Plus size={14}/></button></div><button className="trash" onClick={()=>remove(i.id)}><Trash2 size={16}/></button></div>)}<div className="total"><b>Total</b><strong>{money(total)}</strong></div><button className="button checkout" onClick={whatsapp}>Finalizar pelo WhatsApp</button></>}</section>
    </main>

    <footer id="contato"><Logo/><p>{brand.slogan}</p><div><a href={brand.instagram}><Instagram/> Instagram</a><a href={`https://wa.me/${brand.whatsapp}`}><MessageCircle/> WhatsApp</a></div><small>Pix: {brand.pix} • {brand.address}</small></footer>
    {admin && <AdminModal auth={auth} setAuth={setAuth} close={()=>setAdmin(false)} products={products} updateProducts={updateProducts}/>} 
  </>
}

function AdminModal({auth,setAuth,close,products,updateProducts}){
  const [pass,setPass]=useState('');
  const [form,setForm]=useState({name:'',category:'Buquês',price:'',image:'',description:''});
  if(!auth) return <div className="modal"><div className="panel"><button className="close" onClick={close}><X/></button><h2>Painel administrativo</h2><p>Senha padrão: <b>1234</b>. Depois você pode alterar no código.</p><input type="password" placeholder="Digite a senha" value={pass} onChange={e=>setPass(e.target.value)}/><button className="button" onClick={()=>pass==='1234'?setAuth(true):alert('Senha incorreta')}>Entrar</button></div></div>;
  function submit(e){ e.preventDefault(); const p={...form,id:Date.now(),price:Number(form.price)}; updateProducts([...products,p]); setForm({name:'',category:'Buquês',price:'',image:'',description:''}); }
  function del(id){ updateProducts(products.filter(p=>p.id!==id)); }
  return <div className="modal"><div className="panel admin"><button className="close" onClick={close}><X/></button><h2>Editar catálogo</h2><form onSubmit={submit} className="admin-form"><input required placeholder="Nome do produto" value={form.name} onChange={e=>setForm({...form,name:e.target.value})}/><input required placeholder="Categoria" value={form.category} onChange={e=>setForm({...form,category:e.target.value})}/><input required type="number" placeholder="Preço" value={form.price} onChange={e=>setForm({...form,price:e.target.value})}/><input required placeholder="Link da imagem" value={form.image} onChange={e=>setForm({...form,image:e.target.value})}/><textarea required placeholder="Descrição" value={form.description} onChange={e=>setForm({...form,description:e.target.value})}/><button className="button"><Save size={16}/>Salvar produto</button></form><div className="admin-list">{products.map(p=><div key={p.id}><img src={p.image}/><span>{p.name}<small>{money(p.price)}</small></span><button onClick={()=>del(p.id)}><Trash2 size={16}/></button></div>)}</div></div></div>
}

createRoot(document.getElementById('root')).render(<App/>);
