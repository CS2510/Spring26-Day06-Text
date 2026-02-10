/* Please carefully review the rules about academic integrity found in the academicIntegrity.md file found at the root of this project */

class TriangleComponent extends Component {
    speed = 60
    timeBetweenFiring = 1
    lastFire = this.timeBetweenFiring
    start() {

    }
    update() {
        // console.log(Input.keysDown)
        if(Input.keysDown.includes("ArrowRight")){
            this.transform.position.x += Time.deltaTime * this.speed
        }
        if(Input.keysDown.includes("ArrowLeft")){
            this.transform.position.x += - Time.deltaTime * this.speed
        }

        this.lastFire += Time.deltaTime

        if(this.lastFire > this.timeBetweenFiring){
            this.lastFire -= this.timeBetweenFiring
            instantiate(new BatSymbolGameObject(), this.transform.position.clone())

            GameObject.find("FiredTrackerGameObject").getComponent(FiredTrackerComponent).fired++
        }

    }
    
}