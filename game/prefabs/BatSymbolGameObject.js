/* Please carefully review the rules about academic integrity found in the academicIntegrity.md file found at the root of this project */

class BatSymbolGameObject extends GameObject {
    constructor() {
        super("BatSymbolGameObject")
        this.addComponent(new BatSymbolComponent())
        this.addComponent(new Polygon(), {
            points: [
                new Vector2(0, -10),
                new Vector2(10, 10),
                new Vector2(-10, 10),
            ],
            fillStyle: "red"
        })
    }

}