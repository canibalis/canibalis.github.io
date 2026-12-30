{
const $ = (s, e = document) => e.querySelector(s), $$ = (s, e = document) => [...e.querySelectorAll(s)];
const d = $('dialog'), view = $('.view'), tabs = $('.tabs'), refs = $('.refs');
const WORKS = {
	pair: {
		name: 'folk horror / southern gothic', who: ['@fetid', '@haint'], url: ['https://janitorai.com/profiles/1e23d268-ecf0-48da-8fd4-e71ecc364029_profile-of-fetid', 'https://janitorai.com/profiles/b34c4a21-84ad-4d0c-aa43-29773363d463_profile-of-haint'],
		say: "<p>I already loved their bots, and then they sent me a board that was basically <b>Blair Witch</b> (and I couldn't help getting inspired by <b>Ethel Cain</b> too).</p><p>In the south, people hang bottles on trees to catch haints, so I put Haint's name <b>in jars and left them glowing</b>. Fetid got the woods, with everything <b>tied together out of sticks</b>.</p><p>If you look closely, you can find each of them on the other's page.</p>",
		prints: [["fetid-pc", "fetid"], ["haint-pc", "haint"], ["fetid-bot", "fetid, bot hover"], ["haint-bot", "haint, bot hover"], ["fetid-filtro", "fetid, filters"], ["haint-filtro", "haint, filters"], ["fetid-menu", "fetid, menu"], ["haint-menu", "haint, menu"], ["fetid-cel", "fetid on phone"], ["haint-cel", "haint on phone"]], refs: 6
	},
	gothic: {
		name: 'black gothic', who: '@loviyn', url: 'https://janitorai.com/profiles/8ccc3f84-b4f3-4ac9-a54a-27f4bc4f74c1_profile-of-loviyn', live: 'see it live',
		say: "<p>I always come back to gothic things. <b>Black, white and red</b> are the colors I love the most, and I don't think I'll ever be done with them.</p><p>She let me do what I wanted, so I covered the page in <b>lace, old frames and flowers</b>.</p>",
		prints: [["pc", "full page"], ["bot", "bot hover"], ["filtro", "filters"], ["menu", "menu"], ["notif", "notifications"], ["cel", "on phone"]], refs: 3
	},
	tarot: {
		name: 'tarot', who: '@canibaI', url: 'https://janitorai.com/profiles/844e60fe-6a0d-47f6-a78f-d67f361f768d_profile-of-caniba-i', live: 'see it live',
		say: "<p>I'm weak for anything mystical. I read tarot too, so I chose the cards slowly, one by one, until <b>each of them belonged to its part of the profile</b>.</p><p>She loves red, so I gave her <b>all the red I had</b>. Her favorite bots and her friends are behind the cards. Pick one, and someone will be there.</p>",
		prints: [["pc", "full page"], ["bot", "bot hover"], ["filtro", "filters"], ["pick", "pick a card"], ["friends", "friends"], ["menu", "menu"], ["notif", "notifications"], ["cel", "on phone"]], refs: 6
	},
	social: {
		name: 'social', url: 'https://payhip.com/b/UgVMu', live: 'get it on payhip',
		prints: [["pc", "full page"], ["filtro", "filters"], ["menu", "menu"], ["notif", "notifications"], ["escuro", "dark mode"], ["foto", "photo open"], ["story", "story"], ["cel", "on phone"]]
	},
	profile: {
		name: 'my profile', url: 'https://janitorai.com/profiles/3fc966e7-b925-4c59-904b-6f8bedb62e4a_profile-of-canibalis', live: 'see it live', say: 'this one is the css of my own profile :p',
		prints: [["pc", "full page"], ["filtro", "filters"], ["menu", "menu"], ["notif", "notifications"], ["cel", "on phone"]]
	}
};
function show(b, src, alt, kind) {
	const im = $('img', view);
	im.src = src;
	im.alt = alt;
	view.className = 'view ' + kind;
	view.scrollTop = 0;
	$$('.tabs button, .refs button', d).forEach(x => x.setAttribute('aria-pressed', x === b));
}
$$('[data-see]').forEach(b => b.onclick = () => {
	const t = b.dataset.see, w = WORKS[t], go = $('.info .btn', d);
	$('h3', d).textContent = w.name;
	$('.for', d).innerHTML = w.who ? 'for ' + [w.who].flat().map((n, i) => `<a href="${[w.url].flat()[i]}">${n}</a>`).join(' and ') : '';
	$('.say', d).innerHTML = w.say || '';
	go.hidden = !w.live;
	go.href = w.url;
	go.textContent = w.live || '';
	tabs.innerHTML = w.prints.map(([v, n]) => `<button><img src="p-${t}-${v}.webp" alt="">${n}</button>`).join('');
	refs.innerHTML = Array.from({length: w.refs || 0}, (_, i) => `<button><img src="ref-${t}-${i + 1}.webp" alt="reference ${i + 1}"></button>`).join('');
	$('.rf', d).hidden = !w.refs;
	$$('button', tabs).forEach((x, i) => x.onclick = () => show(x, `${t}-${w.prints[i][0]}.webp?v=3`, `${w.name} css, ${w.prints[i][1]}`, {cel: 'phone', pc: 'whole'}[w.prints[i][0].split('-').pop()] || ''));
	$$('button', refs).forEach((x, i) => x.onclick = () => {
		show(x, `ref-${t}-${i + 1}.webp`, `reference ${i + 1} of the ${w.name} css`, 'ref');
		view.scrollIntoView({block: 'nearest'});
	});
	d.showModal();
	d.scrollTop = 0;
	tabs.firstChild.onclick();
	document.documentElement.style.overflow = 'hidden';
});
$('[data-x]').onclick = () => d.close();
d.onclick = e => {if (e.target === d) d.close()};
d.onclose = () => {document.documentElement.style.overflow = ''};
}
