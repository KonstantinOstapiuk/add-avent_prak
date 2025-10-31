const inputTel = document.querySelector('#tel')
const inputPass = document.querySelector('#password')
const inputItemPass = document.querySelector('#item__password')
const regBtn = document.querySelector('.reg__btn')
const result = document.querySelector('.result')

regBtn.addEventListener('click',(event)=>{
    event.preventDefault()

    const phoneValue =  inputTel.value.trim()
    const inputValue =  inputPass.value.trim()
    const inputItemValue =  inputItemPass.value.trim()


    if(phoneValue ==='' || inputValue === '' || inputItemValue === ''){
       result.textContent='Заполните все поля'
       result.style.color = 'red'
       return
    } 

    if (phoneValue.length < 10){
        result.textContent='Номер должен быть не меньше 10 символов'
       result.style.color = 'red'
       return
    }

    if (inputValue.length < 8){
        result.textContent='Пароль минимум 8 символов'
       result.style.color = 'red'
       return
    }

    if (inputValue !== inputItemValue) {
        result.textContent='Пароли не совпадают'
       result.style.color = 'red'
       return
    }

    result.style.color = 'green'
    result.textContent='Регестрация прошла успешно'
})