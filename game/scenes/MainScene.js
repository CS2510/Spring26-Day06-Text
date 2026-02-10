/* Please carefully review the rules about academic integrity found in the academicIntegrity.md file found at the root of this project */

class MainScene extends Scene{
    constructor(){
        super()
        
        //Instantiate a prefab
        this.instantiate(new TriangleGameObject(), new Vector2(300, 300))

        //Example of an anonymous game object
        const title = this.instantiate(new GameObject("TitleGameObject"), new Vector2( 10, 20))
        title.addComponent(new TextLabel(), {text: "BAT ATTACK"})

        const timeGameObject = this.instantiate(new GameObject("TimeGameObject"), new Vector2( 10, 50))
        timeGameObject.addComponent(new TextLabel(), {text: "Time:"})
        timeGameObject.addComponent(new TimeTrackerComponent())

        const firedTrackerGameObject = this.instantiate(new GameObject("FiredTrackerGameObject"), new Vector2( 10, 80))
        firedTrackerGameObject.addComponent(new TextLabel(), {text: "Fired:"})
        firedTrackerGameObject.addComponent(new FiredTrackerComponent())

        const pointsGameObject = this.instantiate(new GameObject("PointsTrackerGameObject"), new Vector2( 10, 110))
        pointsGameObject.addComponent(new TextLabel(), {text: "Points:"})
        pointsGameObject.addComponent(new PointsTrackerComponent())
    }
}