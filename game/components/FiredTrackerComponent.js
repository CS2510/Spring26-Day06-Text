class FiredTrackerComponent extends Component{
  fired = 0
  update(){
    this.gameObject.getComponent(TextLabel).text = "Fired: " + this.fired
  }
}