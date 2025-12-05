global.log = console.log.bind(console)
global.errlog = console.error.bind(console)
const ts_start = Date.now()

const Geysers = require('./Geysers')
const Geyser = require('./Geyser')
const Time = require('./Time')

// обработчик новых траназкций
Geysers.onFreshTransaction = (tr) => {
    const {sign, ts_grpc, source} = tr

    //log({sign, ts_grpc, source})

     // {
     //     sign: '34KgarmHbRnxN8Cbz16ykvSZ8PxfvgA2UdUPDkjqo1BoEfDTN8Qqtj4i4jnTsR5B1JjdXijH2X8h6L4T8B812Aho',
     //     ts_grpc: 1764956312746,
     //     source: 'https://grpc.fra.shyft.to'
     // }
}

// данные для грпс подключений
//  rabbitstream обертыши (6EF8rrecthR5Dkzon8Nwu78hRvfCKubJ14M5uBEwF6P) не видит, нет меты, пинг для этой урлы отключен

const geysers = [
    {url: 'https://grpc.fra.shyft.to', apikey: '__API_KEY__'},
    // {url: 'https://rabbitstream.fra.shyft.to', apikey: '__API_KEY__'},
    // {url: 'https://solana-yellowstone-grpc.publicnode.com:443', apikey: null},
]

// запускаем бычков и помещаем их в Geysers чтоб не разбежались

geysers.forEach(struct => {
    const id = Geysers.elems.length
    const geyser = new Geyser(id, struct.url, struct.apikey)
    Geysers.elems.push(geyser)

    log(`Play geyser #${id}...`, struct.url)

    geyser.playOrStopOrRestart(true)
})

// че с грпс?

setInterval(() => {
    log('-----------------------------------')

    Geysers.elems.forEach(geyser => {
        log('-----------------------------------')
        const work_time = Time.generate(Date.now() - ts_start)

        log(
            Time.getTime(),
            `Stat #${geyser.id} ${geyser.url}.`,
            `Софт работает: ${work_time}.`
        )

        log(
            `Max slot: ${geyser.max_slot}.`,
            `Stat: ${JSON.stringify(geyser.stat)}`
        )
    })
}, 5000)
