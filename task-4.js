const parent = {};
const child = {};

parent.child = child;
child.parent = parent;

function circularReplacer() {
    const seen = new WeakSet();
    return function (key, value) {
        if (typeof value === "object" && value !== null) {
            if (seen.has(value)) return "[Circular]";
            seen.add(value);
        }
        return value;
    };
}

const safeJSON = JSON.stringify(parent, circularReplacer());
console.log(safeJSON);
