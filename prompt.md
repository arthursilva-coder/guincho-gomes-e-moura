# OBJETIVO
Criar a landing page de uma empresa de guincho. 

## CONTEXTTO
- O nome da empresa é Gomes e Moura Guincho
- a logo deles esta em: assets/logos-sem-fundo.png
- o endereço é: (vou adicionar depois)
- o instagram é: https://www.instagram.com/gomesemouraguinchos/
- o whatsapp é: https://api.whatsapp.com/send/?phone=555196429254&text&type=phone_number&app_absent=0&utm_source=ig
- Google maps: vou adicionar depois
- numero de telefone: 555196429254

## TAREFAS
1. adicionar ao index.html uma estrutura semantica html que tenha sessões com fotos dos serviços, feedbacks (
1. 
debora nunes
2 avaliações
um ano atrás
Excelente atendimento ,veio bem rapidinho e foram bem prestativos
Super recomendo e obrigada pelo atendimento que fez toda a diferença;

2. 
Ronaldo De Oliveira
6 avaliações·21 fotos
um ano atrás
Ótimo atendimento, agilidade em tudo e muita confiança!!
Deus é bom o tempo todo!

3. 
Valdineia Laufer Della Coletta
12 avaliações·3 fotos
um ano atrás
Profissional de qualidade
Atendimento ágil e com todo cuidado no resgate do meu carro
Eu super indico

4. 
Robson Santos
5 avaliações·4 fotos
um ano atrás
Parabéns, agilidade no atendimento e muito profissionalismo.

**todas as avaliações são 5 estrelas**), criar o script.js e style.css, adicionar os efetos e animações necessárias para o tipo do site e elementos de contatos, botões que chamem atenção de quem quer pedir o serviço. 

2. Crie um formulário parecido com esse     


<form class="request-form" id="call-form">
          <div class="form-row">
            <div class="form-field"><label for="caller-name">Seu nome</label><input id="caller-name" name="name" type="text" autocomplete="name" placeholder="Como podemos chamar você?" required /></div>
            <div class="form-field"><label for="caller-phone">Telefone para retorno</label><input id="caller-phone" name="contactPhone" type="tel" autocomplete="tel" inputmode="tel" placeholder="DDD e telefone" required /></div>
          </div>
          <div class="form-field"><label for="service-type">Tipo de atendimento</label>
            <select id="service-type" name="service" required>
              <option value="" disabled selected>Selecione uma opção</option>
              <option>Guincho plataforma</option>
              <option>Remoção de veículo pesado</option>
              <option>Socorro veicular</option>
              <option>Serviço de terraplanagem</option>
              <option>Outro atendimento</option>
            </select>
          </div>
          <div class="form-row">
            <div class="form-field"><label for="origin">Local de origem</label><input id="origin" name="origin" type="text" autocomplete="street-address" placeholder="Rua, bairro ou rodovia" required /></div>
            <div class="form-field"><label for="destination">Destino, se souber</label><input id="destination" name="destination" type="text" placeholder="Endereço ou cidade" /></div>
          </div>
          <div class="form-field"><label for="details">Detalhes do veículo ou da situação <span>(opcional)</span></label><textarea id="details" name="details" rows="3" placeholder="Modelo do veículo e o que aconteceu"></textarea></div>
          <button class="button request-submit" type="submit"><svg class="icon" aria-hidden="true"><use href="#icon-whatsapp"></use></svg> Continuar pelo WhatsApp</button>
          <p class="form-note" id="form-note">A mensagem será aberta para você revisar e enviar.</p>
        </form>

        const callForm = document.querySelector('#call-form');
const returnPhone = document.querySelector('#caller-phone');
const formNote = document.querySelector('#form-note');
const whatsappNumber = '5551999974447'; // (51) 99997-4447

returnPhone?.addEventListener('input', () => returnPhone.setCustomValidity(''));

callForm?.addEventListener('submit', (event) => {
  event.preventDefault();
  if (!callForm.reportValidity()) return;

  const phoneDigits = returnPhone.value.replace(/\D/g, '');
  if (phoneDigits.length < 10 || phoneDigits.length > 13) {
    returnPhone.setCustomValidity('Informe um telefone válido com DDD.');
    returnPhone.reportValidity();
    return;
  }

  const fields = new FormData(callForm);
  const message = [
    '*NOVO CHAMADO — CRISTIAN GUINCHOS*',
    '',
    `*Nome:* ${fields.get('name').trim()}`,
    `*Telefone para retorno:* ${fields.get('contactPhone').trim()}`,
    `*Tipo de atendimento:* ${fields.get('service')}`,
    `*Local de origem:* ${fields.get('origin').trim()}`,
    `*Destino:* ${fields.get('destination').trim() || 'Não informado'}`,
    `*Detalhes:* ${fields.get('details').trim() || 'Não informado'}`,
  ].join('\n');

  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
  const whatsappWindow = window.open(whatsappUrl, '_blank');
  if (whatsappWindow) {
    whatsappWindow.opener = null;
  } else {
    formNote.textContent = 'Não foi possível abrir o WhatsApp. Use o botão de contato ou ligue para (51) 99997-4447.';
    formNote.classList.add('form-note--error');
  }
});

3. Crie um responsivo adequado

## PALHETA DE CORES

Cor principal: #F4EBD9 (60%)

Cor secundária:  #181A1F (30%)

Cor destaque: #F5A623 (10%)