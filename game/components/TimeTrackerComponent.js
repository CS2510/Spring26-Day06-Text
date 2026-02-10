class TimeTrackerComponent extends Component{
  points = 0
  update(){
    this.points++
    this.gameObject.getComponent(TextLabel).text = "Time: " + this.points

  }
}