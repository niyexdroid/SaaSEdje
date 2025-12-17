/*js file 2025*/

var webJs = {

	theme: [
		{'backgroundColor':'#ffffff','foreColor':'#000000'},
		{'backgroundColor':'#000000','foreColor':'#ffffff'},
		{'backgroundColor':'#85B373','foreColor':'#ffffff'},
		{'backgroundColor':'#4169e1','foreColor':'#ffffff'}
	],

	faQpanel: [],

	buttonIdentifier: function(id) {
		if(document.getElementById(id))
			return document.getElementById(id);
	},

	menuGradient: function(index) {
		return { 'back':this.theme[index].backgroundColor, 'fore':this.theme[index].foreColor }
	},

	popMenu: function() {
		const menucolor = this.menuGradient(1);
		const back = menucolor.back;
		const fore = menucolor.fore;

		this.buttonIdentifier('showmenu').addEventListener('click',() => {
			this.buttonIdentifier('ismobile-menu').classList.replace('x-translate-hide','x-translate-show');
			this.buttonIdentifier('ismobile-menu').setAttribute('style','background-color:'+back+'; color:'+fore);
		
			var i, links = document.getElementsByClassName('link');

			for(i=0; i<links.length; i++)
			links[i].setAttribute('style','color:'+fore);
		});

		this.buttonIdentifier('hidemenu').addEventListener('click',() => {
			this.buttonIdentifier('ismobile-menu').classList.replace('x-translate-show','x-translate-hide');
			this.buttonIdentifier('ismobile-menu').removeAttribute('background-color');
			this.buttonIdentifier('ismobile-menu').removeAttribute('color');
		});
	},

	boxFlip: function(obj) {
		const visual = obj.getAttribute('data-visual');
		const index = obj.getAttribute('data-index');

		const panel = this.buttonIdentifier('saas-testimonial');
		const container = panel.getElementsByTagName('span')[index];
		const fore = container.getElementsByTagName('div')[0];
		const back = container.getElementsByTagName('div')[1];

		if(visual === 'fore') {
			container.setAttribute('style','transform:rotate3d(-5,-5,-5,-360deg)');
			fore.classList.replace('block-element','noshow');
			back.classList.replace('noshow','block-element');
		} else if(visual === 'back') {
			container.setAttribute('style','transform:rotate3d(1,1,1,360deg)');
			fore.classList.replace('noshow','block-element');
			back.classList.replace('block-element','noshow');
		}
	},

	siteFaQs: function(obj) {
		
		const faQstack = this.faQpanel;
		
		var panel;

		if(typeof obj !== 'string') { panel = obj.getAttribute('data-panel'); }
		else { panel = obj; }

		const index = faQstack.map(db => db.box).indexOf(panel);
		const get_panel = this.buttonIdentifier(panel);

		if(index > -1) {
			if(faQstack[index].toggle == 'on') {
				faQstack[index].toggle = 'off';
				get_panel.classList.add('noshow');
				get_panel.classList.replace('top-pull-30','top-pull-50');
			} else if(faQstack[index].toggle == 'off') {
				faQstack[index].toggle = 'on';
				get_panel.classList.remove('noshow');
				get_panel.classList.replace('top-pull-50','top-pull-30');
			}
		} else {
			get_panel.classList.remove('noshow');
			get_panel.classList.replace('top-pull-50','top-pull-30');
			faQstack.push({'box':panel,'toggle':'on'});
		}
	},

	chatBox: function() {

		const get_chatbox = this.buttonIdentifier('chat-box');
		const get_wchannel = this.buttonIdentifier('whatsapp-channel');
		const get_wa = this.buttonIdentifier('wa');

		setTimeout(() => {
			get_chatbox.classList.replace('y-translate-hide','y-translate-show');
			get_chatbox.addEventListener('mouseover',() => {
				get_wa.classList.replace('grey-1-theme','dark-deep-black-theme');
				get_wa.classList.add('white-font');
				get_chatbox.classList.replace('xhover-shadow-faded','xhover-shadow');
				get_wchannel.classList.remove('noshow');
				get_wchannel.classList.replace('top-push-50','top-push-15');
			},false);
			get_chatbox.addEventListener('mouseout',() => {
				get_wa.classList.replace('dark-deep-black-theme','grey-1-theme');
				get_wa.classList.remove('white-font');
				get_chatbox.classList.replace('xhover-shadow','xhover-shadow-faded');
				get_wchannel.classList.add('noshow');
				get_wchannel.classList.replace('top-push-15','top-push-50');
			},false);
		},5000);
	}
}


webJs.popMenu();
webJs.chatBox();
