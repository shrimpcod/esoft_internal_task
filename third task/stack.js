function stack(value) {
    let stack = new Array()
    const open = ['(', '[', '{']
    const close = [')', ']', '}']
    for (const element of value){
        if (open.includes(element)) {
            stack.push(element)
        } else if (close.includes(element) && stack.length != 0) {
            const idx = close.indexOf(element)
            const openSkobka = open[idx]
            const lastStackElement = stack.pop()
            if (openSkobka != lastStackElement) {
                return false
            } 
        } else {
            return false
        }
    }

    if (stack.length == 0) {
        return true
    } else {
        return false
    }
}
