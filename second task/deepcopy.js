function deepcopy(value) {
    const copies = new WeakMap()

    function copyValue(value) {
        const valueType = typeof(value)

        if ( value == null
        || valueType == "string"
        || valueType == "number"
        || valueType == "bigint"
        || valueType == "boolean"
        || valueType == "symbol"
        || valueType == "function") {
            return value
        }

        if (copies.has(value)) {
            return copies.get(value)
        }

        if (Array.isArray(value)) {
            let newArray = new Array(value.length)
            Object.setPrototypeOf(newArray, Object.getPrototypeOf(value))
            copies.set(value, newArray)
            value.forEach((val, idx) => {
                newArray[idx] = copyValue(val)
            });
            return newArray
        }

        if (value instanceof Date) {
            const time = value.getTime()
            const newDate = new Date(time)
            Object.setPrototypeOf(newDate, Object.getPrototypeOf(value))
            copies.set(value, newDate)
            return newDate
        }

        if (value instanceof Map) {
            let newMap = new Map()
            Object.setPrototypeOf(newMap, Object.getPrototypeOf(value))
            copies.set(value, newMap)
            value.forEach((val, key) => {
                newMap.set(copyValue(key), copyValue(val))
            })
            return newMap
        }

        if (value instanceof Set) {
            let newSet = new Set()
            Object.setPrototypeOf(newSet, Object.getPrototypeOf(value))
            copies.set(value, newSet)
            value.forEach(val => {
                newSet.add(copyValue(val))
            })
            return newSet
        }

        if (valueType == "object") {
            let newObject = new Object()
            Object.setPrototypeOf(newObject, Object.getPrototypeOf(value))
            copies.set(value, newObject)
            Reflect.ownKeys(value).forEach(key => {
                newObject[key] = copyValue(value[key])
            })
            return newObject
        }


    }

    return copyValue(value)
}
