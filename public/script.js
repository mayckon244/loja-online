async function comprar(produto, preco){
    const resposta = await fetch("/checkout", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },


        body: JSON.stringify({
            produto,
            preco
        })
    })


    const dados = await resposta.json()


    const stripe = Stripe("pk_test_51TdTQ1ERJYkc9KH3AkDahHc7GvrVRUpWUsWWKatkyOXvqsXS0kfbqfIIP8APGnBtkhFKKVNPexEYEv4Ay5frO05X00ySTu5rzy")


    stripe.redirectToCheckout({
        sessionId: dados.id
    })
}
