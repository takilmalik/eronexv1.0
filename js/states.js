const States = {

  MENU: {
    render() {
      UI.clear();
      UI.renderTitle("ERONEX");
      UI.renderText("Zihin bir savaş alanıdır.");
      UI.renderButton("Başla", () => {
        Game.goTo("PHASE1");
      });
    }
  },

  PHASE1: {
    render() {
      Phases.phase1();
    }
  },

  PHASE2: {
    render() {
      Phases.phase2();
    }
  },

  RESULT: {
    render() {
      UI.clear();
      UI.renderTitle("Sonuç");
      UI.renderText("Skor: " + Game.score);
      UI.renderButton("Menüye Dön", () => {
        Game.reset();
      });
    }
  },

  GAMEOVER: {
    render() {
      UI.clear();
      UI.renderTitle("Game Over");
      UI.renderText("Skor: " + Game.score);
      UI.renderButton("Tekrar Dene", () => {
        Game.reset();
      });
    }
  }

};