export function initSkillFilters(listen, cyberAudio) {
  function initFilters(selector, apply, initialFilter = 'all') {
    const buttons = document.querySelectorAll(selector);
    function select(button) {
      buttons.forEach((item) => {
        item.classList.toggle('active', item === button);
        item.setAttribute('aria-pressed', String(item === button));
      });
      apply(button.dataset.filter);
    }
    buttons.forEach((button) =>
      listen(button, 'click', () => {
        cyberAudio.click();
        select(button);
      }),
    );
    select([...buttons].find((button) => button.dataset.filter === initialFilter) || buttons[0]);
  }

  function initSkills() {
    const list = document.getElementById('tool-list');
    const tools = [...list.children];
    const more = document.getElementById('more-skills');
    const narrow = matchMedia('(max-width: 1023px)');
    let matches = tools;
    let expanded = false;
    function render() {
      const limit = narrow.matches ? 12 : 18;
      const visible = expanded || matches.length === limit + 1 ? matches : matches.slice(0, limit);
      list.dataset.visible = visible.length;
      tools.forEach((tool) => {
        tool.hidden = !visible.includes(tool);
      });
      more.hidden = matches.length <= limit;
      more.setAttribute('aria-expanded', String(expanded));
      more.children[0].hidden = expanded;
      more.children[1].hidden = !expanded;
    }

    initFilters('.skill-filters button', (category) => {
      matches = tools.filter((tool) => category === 'all' || tool.dataset.skill.split(' ').includes(category));
      expanded = false;
      render();
    });
    listen(more, 'click', () => {
      expanded = !expanded;
      render();
      if (!expanded && more.getBoundingClientRect().top < 85) {
        document.querySelector('.skill-filters').scrollIntoView({ block: 'start' });
      }
    });
    listen(narrow, 'change', () => {
      expanded = false;
      render();
    });
  }

  initSkills();
}
