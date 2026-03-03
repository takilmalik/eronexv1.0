const Game = {

  state: null,
  score: 0,
  currentStage: 1,
  _timer: null,

  start() {
    this.goTo("MENU");
  },

  goTo(newState) {

    // 🔥 Her state geçişinde timer temizlenir
    if (this._timer) {
      clearInterval(this._timer);
      this._timer = null;
    }

    this.state = newState;
    this.render();
  },

  addScore(amount) {
    this.score += amount;
  },

  reset() {
    this.score = 0;
    this.currentStage = 1;
    this.goTo("MENU");
  },

  render() {
    States[this.state].render();
  }

};

Game.start();