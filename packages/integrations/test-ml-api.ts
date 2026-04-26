async function test() {
    const id = 'MLB3414505230' // Some product ID or MLB1027172677
    const response = await fetch(`https://api.mercadolibre.com/items/MLB1027172677`)
    console.log(response.status)
    const data = await response.json()
    console.log(data.title, data.pictures?.length)
}
test()
