
const modeButton = document.getElementById('modeToggle');


const bodyElement = document.body;


modeButton.addEventListener('click',function(){
	
	bodyElement.classList.toggle('dark-mode');


	if (bodyElement.classList.contains('dark-mode')) {

		modeButton.textContent = 'Aktifkan Mode Terang';

	}else{
		modeButton.textContent = 'Aktifkan Mode Gelap';
	}
});