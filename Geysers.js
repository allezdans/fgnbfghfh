const That = module.exports = class Geysers {
    static elems = []
    static max_slot = null
    static onFreshTransaction = null

    static trs = {
        assoc: {},
        arr: []
    }

    static push(tr) {
        That.trs.assoc[tr.sign] = tr
        That.trs.arr.push(tr)

        if (That.onFreshTransaction !== null) {
            That.onFreshTransaction(tr)
        }
    }
}