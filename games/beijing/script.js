document.addEventListener('DOMContentLoaded', function () {
  var launchBtn = document.getElementById('launch-btn');
  if (launchBtn) {
    launchBtn.addEventListener('click', function () {
      window.parent.closeGame();
      window.parent.openChapter(3);
    });
  }
  var knowledgeLink = document.getElementById('knowledge-link');
  if (knowledgeLink) {
    knowledgeLink.addEventListener('click', function (e) {
      e.preventDefault();
      window.parent.closeGame();
    });
  }
});
