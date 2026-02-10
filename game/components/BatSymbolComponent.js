/* Please carefully review the rules about academic integrity found in the academicIntegrity.md file found at the root of this project */

class BatSymbolComponent extends Component {
    speed = 200
    start() {
        // console.log("I started")
    }
    update() {
        // console.log("I updated")
        // this.transform.position.x += Time.deltaTime * 30
        this.transform.position.y -= Time.deltaTime * this.speed

        if(this.transform.position.y < -50){
            this.gameObject.destroy()
        }
    }
    onDestroy(){
        console.log("I was destroyed")
        Globals.points++
    }

}