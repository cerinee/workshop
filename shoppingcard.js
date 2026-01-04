
document.addEventListener('DOMContentLoaded', function () {
const heartbtn = document.querySelectorAll('.fa-heart')
const quantity = document.querySelectorAll('.fa-plus-circle')
const quantity1 = document.querySelectorAll('.fa-minus-circle')
const remove = document.querySelectorAll('.fa-trash-alt')
const blackheart = document.querySelector('.blackheart')
const card = document.querySelectorAll('.list-products > .card-body')
const total = document.querySelector('.total')



heartbtn.forEach(button => {
    button.addEventListener('click', function (){
    button.classList.toggle('blackheart')
})
});
    quantity.forEach(plus => {
        plus.addEventListener('click', function () {
            console.log(plus.nextElementSibling)
            let q = Number(plus.nextElementSibling.textContent)
            plus.nextElementSibling.textContent = q + 1
            updateTotal()
        })
        

    })
quantity1.forEach(moins => {
    moins.addEventListener('click', function (){
        console.log(moins.previousElementSibling)
    let q1 = Number (moins.previousElementSibling.textContent)
    if (moins.previousElementSibling.textContent == 0) {
        moins.previousElementSibling.textContent = 0
    }else{
        moins.previousElementSibling.textContent = q1 - 1
        updateTotal()
    } 
    })
})
remove.forEach(rm => {
    rm.addEventListener('click', function(){
        rm.parentElement.parentElement.parentElement.parentElement.remove()
        updateTotal
    })
    
})

function updateTotal() {
    let sum = 0

    document.querySelectorAll('.quantity').forEach(qtySpan => {
        const cardBody = qtySpan.parentElement.parentElement.parentElement
        const price = parseInt(cardBody.querySelector('.unit-price').textContent)
        const qty = Number(qtySpan.textContent)

        sum += price * qty
    })

    total.textContent = sum + " $"
}




})