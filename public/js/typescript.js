//js file

const info = ['Pay at every enterprise checkout point easily','Add funds to your card in less than five minutes','Pay online for your shoppings'];

window.addEventListener('load',() => {

	setTimeout(() => {
		var obj = document.getElementById('typer');
		var text = obj.innerHTML;
		var char = text.length;
		var indexes = (text.length) - 1;
		var start = 0, alpha = 1;
		//obj.innerHTML = text.slice(indexes,char);

		var typing = setInterval(() => {
			if(start == 0) { obj.innerHTML = ''; }
			chgclass('puncher','block-element cs-width-40 cs-height-3 push motion-x');
			obj.innerHTML = obj.innerHTML + text.slice(start,alpha);
			if(start > indexes && alpha > char) { clearInterval(typing); }
			else { start += 1; alpha += 1; }
		},100);
	},500);

	var index = 0;

	setInterval(() => {
		
		if(index >= Number(info.length) - 1) { index = 0; }
		else { index += 1; }

		chgclass('puncher','noshow cs-width-40 cs-height-3 push motion-x');

		var obj = document.getElementById('typer');
		var punch = document.getElementById('puncher');
		var text = info[index];
		var char = text.length;
		var indexes = (text.length) - 1;
		var start = 0, alpha = 1;
		//obj.innerHTML = text.slice(indexes,char);

		var typing = setInterval(() => {
			if(start == 0) { obj.innerHTML = ''; }
			chgclass('puncher','block-element cs-width-40 cs-height-3 push motion-x');
			obj.innerHTML = obj.innerHTML + text.slice(start,alpha);
			if(start > indexes && alpha > char) { start = 0; alpha = 1; clearInterval(typing); }
			else { start += 1; alpha += 1; }
		},100);

	},7500);

});