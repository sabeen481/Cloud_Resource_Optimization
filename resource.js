const searchInput=document.getElementById('searchInput');
const categorySelect=document.getElementById('categorySelect');
const statusSelect=document.getElementById('statusSelect');
const cards=document.querySelectorAll('.card');
const count=document.getElementById('count');
const emptyMsg=document.getElementById('emptyMsg');

function filterCards(){
  const search=searchInput.value.toLowerCase().trim();
  const category=categorySelect.value;
  const status=statusSelect.value;
  let visible=0;

  cards.forEach(card=>{
    const okSearch=card.innerText.toLowerCase().includes(search);
    const okCategory=!category||card.dataset.category.includes(category);
    const okStatus=!status||card.dataset.status===status;
    const show=okSearch&&okCategory&&okStatus;
    card.style.display=show?'block':'none';
    if(show)visible++;
  });

  count.textContent=visible+' Found';
  emptyMsg.style.display=visible===0?'block':'none';
}

searchInput.addEventListener('input',filterCards);
categorySelect.addEventListener('change',filterCards);
statusSelect.addEventListener('change',filterCards);
document.getElementById('searchBtn').addEventListener('click',filterCards);

document.querySelectorAll('.book-btn').forEach(btn=>{
  btn.addEventListener('click',()=>{
    const card=btn.closest('.card');
    const name=card.querySelector('h3').innerText;
    if(card.dataset.status==='booked'){
      alert('❌ '+name+' already booked hai!');
    }else{
      alert('✅ '+name+' successfully booked!');
      btn.textContent='Booked ✓';
      btn.disabled=true;
      card.dataset.status='booked';
      const s=card.querySelector('.status');
      s.textContent='● Booked';
      s.className='status booked';
    }
  });
});

cards.forEach((card,i)=>setTimeout(()=>card.classList.add('show'),i*160));