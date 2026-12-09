(function mountAppViews() {
  const views = window.APP_VIEWS || {};

  const main = document.getElementById('appMain');
  if (main) {
    main.innerHTML = [
      views.home || '',
      views.tasks || '',
      views.archive || '',
      views.priority || '',
      views.subjects || '',
      views.calendar || '',
      views.schedule || '',
      views.progress || '',
      views.settings || ''
    ].join('\n');
  }

  const modalsAnchor = document.getElementById('appModalsAnchor');
  if (modalsAnchor) {
    const modalsMarkup = [
      views.taskModals || '',
      views.pickerModals || '',
      views.academicModals || ''
    ].join('\n');
    modalsAnchor.insertAdjacentHTML('beforebegin', modalsMarkup);
    modalsAnchor.remove();
  }
})();
