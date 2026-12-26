// Player counter on the title screen, worded and counted as in LOCAL LIFE: a browser that has not played yet adds a player,
// every start of the game adds a launch. GitHub Pages cannot store anything, so the numbers live in Abacus, a free counting service.
// Only the published game counts; copies and tests elsewhere just run without the line. No cookies and no player id are sent.
const HOME='vektoris-lab.github.io',API='https://abacus.jasoncameron.dev',SPACE='spacer-z-lunka',MARK='luna-licznik'
async function ask(action,key){
 const r=await fetch(`${API}/${action}/${SPACE}/${key}`,{cache:'no-store',credentials:'omit',referrerPolicy:'no-referrer',signal:AbortSignal.timeout?.(10000)})
 if(!r.ok)throw Error('HTTP '+r.status)
 const {value}=await r.json()
 if(!Number.isSafeInteger(value)||value<1)throw Error('value')
 return value
}
export async function visits(tag){
 if(location.hostname!==HOME)return
 let fresh=false
 try{fresh=!localStorage.getItem(MARK)}catch{}
 try{
  const [players,launches]=await Promise.all([
   ask(fresh?'hit':'get','gracze').then(n=>{if(fresh)try{localStorage.setItem(MARK,'1')}catch{}return n}),
   ask('hit','uruchomienia')])
  const b=document.createElement('b'),n=v=>v.toLocaleString('pl-PL')
  b.textContent=n(players)
  tag.replaceChildren('👥 Zagrało już ',b,` ${players===1?'gracz':'graczy'} • uruchomień: ${n(launches)}`);tag.hidden=false
 }catch{} // the counter must never get in the way of the game
}
