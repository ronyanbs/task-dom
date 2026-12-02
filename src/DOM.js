export function appendToBody(tag, content, count) {
    for (let i = 0; i < count; i++) {
        const el = document.createElement(tag);
        el.textContent = content;
        document.body.appendChild(el);
    }
}

export function generateTree(childrenCount, level) {
    function buildNode(depth) {
        const node = document.createElement('div');
        node.className = `item_${depth}`;
        if (depth < level) {
            for (let i = 0; i < childrenCount; i++) {
                node.appendChild(buildNode(depth + 1));
            }
        }
        return node;
    }

    return buildNode(1);
}

export function replaceNodes() {
    const root = generateTree(2, 3);
    const nodesToReplace = root.querySelectorAll('.item_2');
    nodesToReplace.forEach((oldNode) => {
        const section = document.createElement('section');
        section.className = oldNode.className;
        while (oldNode.firstChild) {
            section.appendChild(oldNode.firstChild);
        }
        oldNode.replaceWith(section);
    });

    return root;
}
