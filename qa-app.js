(function () {
  window.QA_APP_LOADED = true;

  var questions = window.QUESTION_BANK || [];
  var theory = window.THEORY_BANK || [];
  var state = {
    mode: "bank",
    interview: [],
    current: 0,
    answers: [],
    answerVisible: false,
    showWrongOnly: false,
    activeTheoryId: "",
    activeTheorySectionId: ""
  };

  function byId(id) {
    return document.getElementById(id);
  }

  var els = {
    bankTab: byId("bankTab"),
    interviewTab: byId("interviewTab"),
    theoryTab: byId("theoryTab"),
    bankFilters: byId("bankFilters"),
    interviewFilters: byId("interviewFilters"),
    theoryFilters: byId("theoryFilters"),
    bankActions: byId("bankActions"),
    interviewActions: byId("interviewActions"),
    theoryActions: byId("theoryActions"),
    bankView: byId("bankView"),
    interviewView: byId("interviewView"),
    theoryView: byId("theoryView"),
    search: byId("search"),
    topic: byId("topic"),
    level: byId("level"),
    questionType: byId("questionType"),
    hasCode: byId("hasCode"),
    interviewSearch: byId("interviewSearch"),
    interviewTopic: byId("interviewTopic"),
    interviewLevel: byId("interviewLevel"),
    interviewQuestionType: byId("interviewQuestionType"),
    interviewHasCode: byId("interviewHasCode"),
    theorySearch: byId("theorySearch"),
    theoryTopic: byId("theoryTopic"),
    shownCount: byId("shownCount"),
    totalCount: byId("totalCount"),
    stats: byId("stats"),
    interviewCurrent: byId("interviewCurrent"),
    interviewTotal: byId("interviewTotal"),
    interviewQuestion: byId("interviewQuestion"),
    interviewMedia: byId("interviewMedia"),
    interviewCorrect: byId("interviewCorrect"),
    interviewProgress: byId("interviewProgress"),
    interviewBadges: byId("interviewBadges"),
    interviewAnswer: byId("interviewAnswer"),
    showInterviewAnswer: byId("showInterviewAnswer"),
    markWrong: byId("markWrong"),
    markRight: byId("markRight"),
    interviewResult: byId("interviewResult")
  };

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }

  function topicClass(value) {
    if (value === "C#") return "topic-csharp";
    if (value === "Базы данных") return "topic-db";
    if (value === "Паттерны проектирования") return "topic-patterns";
    return "topic-arch";
  }

  function questionType(item) {
    return item.type || "Теория";
  }

  function isPopularTag(value) {
    return String(value).toLowerCase() === "популярное";
  }

  function normalizedTags(item) {
    var source = item.tags || [];
    var result = [];
    var hasPopular = Boolean(item.popular);

    for (var i = 0; i < source.length; i++) {
      if (isPopularTag(source[i])) hasPopular = true;
      else result.push(source[i]);
    }

    if (hasPopular) result.unshift("Популярное");
    return result;
  }

  function isPopular(item) {
    return normalizedTags(item).length > 0 && isPopularTag(normalizedTags(item)[0]);
  }

  function imageList(item, singleField, listField) {
    var result = [];
    if (item[singleField]) result.push(item[singleField]);
    if (item[listField] && item[listField].length) {
      for (var i = 0; i < item[listField].length; i++) result.push(item[listField][i]);
    }
    return result;
  }

  function normalizeImage(image) {
    if (typeof image === "string") {
      return { src: image, alt: "Иллюстрация к вопросу", caption: "" };
    }
    return {
      src: image.src || image.url || "",
      alt: image.alt || image.caption || "Иллюстрация к вопросу",
      caption: image.caption || ""
    };
  }

  function renderQuestionMedia(item) {
    var images = imageList(item, "image", "images");
    return renderMedia(images);
  }

  function renderAnswerMedia(item) {
    var images = imageList(item, "answerImage", "answerImages");
    return renderMedia(images);
  }

  function renderMedia(images) {
    if (!images.length) return "";

    var html = '<div class="question-media">';
    for (var i = 0; i < images.length; i++) {
      var image = normalizeImage(images[i]);
      if (!image.src) continue;
      html += '<figure class="question-image">' +
        '<img src="' + escapeHtml(image.src) + '" alt="' + escapeHtml(image.alt) + '" loading="lazy" />';
      if (image.caption) {
        html += '<figcaption>' + escapeHtml(image.caption) + '</figcaption>';
      }
      html += '</figure>';
    }
    html += '</div>';
    return html;
  }

  function renderQuestionText(item) {
    return '<div class="question">' + escapeHtml(item.q) + renderQuestionMedia(item) + renderTheoryLinks(item) + '</div>';
  }

  function theoryById(id) {
    return findTheoryNode(id).node;
  }

  function findTheoryNode(id) {
    return findTheoryNodeIn(theory, id, []);
  }

  function findTheoryNodeIn(nodes, id, parents) {
    for (var i = 0; i < nodes.length; i++) {
      var node = nodes[i];
      if (node.id === id) return { node: node, parents: parents };
      var found = findTheoryNodeIn(node.children || [], id, parents.concat([node]));
      if (found.node) return found;
    }
    return { node: null, parents: [] };
  }

  function flattenTheoryArticles(nodes, result) {
    result = result || [];
    for (var i = 0; i < nodes.length; i++) {
      if (isTheoryArticle(nodes[i])) result.push(nodes[i]);
      flattenTheoryArticles(nodes[i].children || [], result);
    }
    return result;
  }

  function flattenTheoryNodes(nodes, result) {
    result = result || [];
    for (var i = 0; i < nodes.length; i++) {
      result.push(nodes[i]);
      flattenTheoryNodes(nodes[i].children || [], result);
    }
    return result;
  }

  function isTheoryArticle(node) {
    return node && (node.type === "article" || node.blocks);
  }

  function isTheorySection(node) {
    return node && !isTheoryArticle(node);
  }

  function renderTheoryLinks(item) {
    var ids = item.theoryIds || (item.theoryId ? [item.theoryId] : []);
    if (!ids.length) return "";

    var html = '<div class="theory-links">';
    for (var i = 0; i < ids.length; i++) {
      var article = theoryById(ids[i]);
      if (!article) continue;
      html += '<button class="theory-link" type="button" data-theory-id="' + escapeHtml(article.id) + '">' +
        escapeHtml(article.title) +
        '</button>';
    }
    html += '</div>';
    return html;
  }

  function detectLanguage(code) {
    var text = String(code).toLowerCase();
    return /\bselect\b|\binsert\b|\bupdate\b|\bcreate\b|\bwhere\b|\bjoin\b/.test(text) ? "sql" : "csharp";
  }

  function syntaxHighlight(code) {
    return escapeHtml(code);
  }

  function renderCode(code) {
    var language = detectLanguage(code);
    return '<div class="code-wrap">' +
      '<div class="code-toolbar"><span>' + (language === "sql" ? "SQL" : "C#") + '</span><button class="copy" type="button">Копировать</button></div>' +
      '<pre><code>' + syntaxHighlight(code) + '</code></pre>' +
      '</div>';
  }

  function renderAnswerPart(part) {
    if (part && part.type === "table") return renderAnswerTable(part);
    return "<p>" + escapeHtml(part) + "</p>";
  }

  function renderAnswerTable(table) {
    var headers = table.headers || [];
    var rows = table.rows || [];
    var html = '<div class="answer-table-wrap"><table class="answer-table">';

    if (headers.length) {
      html += "<thead><tr>";
      for (var h = 0; h < headers.length; h++) html += "<th>" + escapeHtml(headers[h]) + "</th>";
      html += "</tr></thead>";
    }

    html += "<tbody>";
    for (var r = 0; r < rows.length; r++) {
      html += "<tr>";
      var cells = rows[r] || [];
      for (var c = 0; c < cells.length; c++) html += "<td>" + escapeHtml(cells[c]) + "</td>";
      html += "</tr>";
    }
    html += "</tbody></table></div>";
    return html;
  }

  function answerText(part) {
    if (!part || part.type !== "table") return String(part || "");
    var rows = part.rows || [];
    return [part.headers || []].concat(rows).map(function (row) {
      return row.join(" ");
    }).join(" ");
  }

  function renderAnswer(item) {
    var html = "";
    if (questionType(item) === "Что выведет код") {
      if (item.code) html += renderCode(item.code);
      html += '<details class="inner-spoiler"><summary>Показать ответ</summary><div class="inner-answer">';
      for (var j = 0; j < item.a.length; j++) {
        html += renderAnswerPart(item.a[j]);
      }
      html += renderAnswerMedia(item);
      html += "</div></details>";
      return html;
    }

    for (var i = 0; i < item.a.length; i++) {
      html += renderAnswerPart(item.a[i]);
    }
    html += renderAnswerMedia(item);
    if (item.code) html += renderCode(item.code);
    return html;
  }

  function fullText(item) {
    return [
      item.q,
      item.topic,
      item.level,
      questionType(item),
      normalizedTags(item).join(" "),
      item.a.map(answerText).join(" "),
      item.code || "",
      (item.theoryIds || []).map(function (id) {
        var article = theoryById(id);
        return article ? article.title + " " + article.summary : "";
      }).join(" "),
      imageList(item, "image", "images").concat(imageList(item, "answerImage", "answerImages")).map(function (image) {
        image = normalizeImage(image);
        return [image.src, image.alt, image.caption].join(" ");
      }).join(" ")
    ].join(" ").toLowerCase();
  }

  function checkedValues(group) {
    var values = [];
    if (!group) return values;
    var inputs = group.querySelectorAll("input[type='checkbox']:checked");
    for (var i = 0; i < inputs.length; i++) values.push(inputs[i].value);
    return values;
  }

  function matchesAny(selected, value) {
    return !selected.length || selected.indexOf(value) !== -1;
  }

  function matchesControls(item, controls) {
    var term = controls.search.value.replace(/^\s+|\s+$/g, "").toLowerCase();
    var topicValues = checkedValues(controls.topic);
    var levelValues = checkedValues(controls.level);
    var typeValues = checkedValues(controls.questionType);
    var codeValues = checkedValues(controls.hasCode);
    var hasCode = Boolean(item.code);
    var popularSelected = typeValues.indexOf("Популярное") !== -1;
    var regularTypeValues = typeValues.filter(function (value) {
      return value !== "Популярное";
    });
    var typeOk = (!regularTypeValues.length || matchesAny(regularTypeValues, questionType(item))) &&
      (!popularSelected || isPopular(item));
    var codeOk = !codeValues.length ||
      (hasCode && codeValues.indexOf("yes") !== -1) ||
      (!hasCode && codeValues.indexOf("no") !== -1);

    return (!term || fullText(item).indexOf(term) !== -1) &&
      matchesAny(topicValues, item.topic) &&
      matchesAny(levelValues, item.level) &&
      typeOk &&
      codeOk;
  }

  function matchesBank(item) {
    return matchesControls(item, {
      search: els.search,
      topic: els.topic,
      level: els.level,
      questionType: els.questionType,
      hasCode: els.hasCode
    });
  }

  function matchesInterview(item) {
    return matchesControls(item, {
      search: els.interviewSearch,
      topic: els.interviewTopic,
      level: els.interviewLevel,
      questionType: els.interviewQuestionType,
      hasCode: els.interviewHasCode
    });
  }

  function renderStats(items) {
    var names = ["C#", "Базы данных", "Архитектура", "Паттерны проектирования"];
    var html = "";
    for (var i = 0; i < names.length; i++) {
      var count = 0;
      for (var j = 0; j < items.length; j++) {
        if (items[j].topic === names[i]) count++;
      }
      html += '<div class="stat"><span>' + names[i] + '</span><strong>' + count + '</strong></div>';
    }
    els.stats.innerHTML = html;
  }

  function filteredQuestions() {
    var result = [];
    for (var i = 0; i < questions.length; i++) {
      if (matchesBank(questions[i])) result.push(questions[i]);
    }
    return result.sort(function (left, right) {
      var leftPopular = isPopular(left) ? 1 : 0;
      var rightPopular = isPopular(right) ? 1 : 0;
      if (leftPopular !== rightPopular) return rightPopular - leftPopular;
      return questions.indexOf(left) - questions.indexOf(right);
    });
  }

  function interviewSourceQuestions() {
    var result = [];
    for (var i = 0; i < questions.length; i++) {
      if (matchesInterview(questions[i])) {
        result.push(questions[i]);
      }
    }
    return result;
  }

  function renderBank() {
    if (!questions.length) {
      els.bankView.innerHTML = '<div class="empty">База вопросов не загрузилась. Проверьте файл qa-data.js.</div>';
      return;
    }

    var items = filteredQuestions();
    els.shownCount.textContent = items.length;
    els.totalCount.textContent = questions.length;
    renderStats(items);

    if (!items.length) {
      els.bankView.innerHTML = '<div class="empty">Ничего не найдено. Попробуйте изменить поиск или фильтры.</div>';
      return;
    }

    var html = "";
    for (var i = 0; i < items.length; i++) {
      var item = items[i];
      var sourceIndex = questions.indexOf ? questions.indexOf(item) : i;
      html += '<details data-index="' + sourceIndex + '">' +
        '<summary><div class="q-head">' +
        '<span class="q-index">#' + (sourceIndex + 1) + '</span>' +
        renderQuestionText(item) +
        '<div class="badges">' +
        '<span class="badge ' + topicClass(item.topic) + '">' + escapeHtml(item.topic) + '</span>' +
        '<span class="badge">' + escapeHtml(item.level) + '</span>' +
        '<span class="badge type-badge">' + escapeHtml(questionType(item)) + '</span>';

      var tags = normalizedTags(item);
      for (var t = 0; t < tags.length && t < 3; t++) {
        html += '<span class="badge' + (isPopularTag(tags[t]) ? ' popular-badge' : '') + '">' + escapeHtml(tags[t]) + '</span>';
      }

      html += '</div></div></summary>' +
        '<div class="answer">' + renderAnswer(item) + '</div>' +
        '</details>';
    }

    els.bankView.innerHTML = html;
    bindCopyButtons(els.bankView);
    bindTheoryLinks(els.bankView);
  }

  function bindTheoryLinks(root) {
    var links = root.querySelectorAll(".theory-link");
    for (var i = 0; i < links.length; i++) {
      links[i].onclick = function (event) {
        event.preventDefault();
        event.stopPropagation();
        openTheory(this.getAttribute("data-theory-id"));
      };
    }
  }

  function bindCopyButtons(root) {
    var buttons = root.querySelectorAll(".copy");
    for (var i = 0; i < buttons.length; i++) {
      buttons[i].onclick = function () {
        var wrap = this.parentNode.parentNode;
        var text = wrap.querySelector("code").innerText;
        var button = this;
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text);
        }
        button.textContent = "Скопировано";
        window.setTimeout(function () {
          button.textContent = "Копировать";
        }, 1200);
      };
    }
  }

  function toggleClass(el, name, enabled) {
    if (!el) return;
    if (enabled) el.classList.add(name);
    else el.classList.remove(name);
  }

  function setMode(mode) {
    state.mode = mode;
    var isBank = mode === "bank";
    var isInterview = mode === "interview";
    var isTheory = mode === "theory";
    toggleClass(els.bankTab, "active", isBank);
    toggleClass(els.interviewTab, "active", isInterview);
    toggleClass(els.theoryTab, "active", isTheory);
    toggleClass(els.bankFilters, "hidden", !isBank);
    toggleClass(els.interviewFilters, "hidden", !isInterview);
    toggleClass(els.theoryFilters, "hidden", !isTheory);
    toggleClass(els.bankActions, "hidden", !isBank);
    toggleClass(els.interviewActions, "hidden", !isInterview);
    toggleClass(els.theoryActions, "hidden", !isTheory);
    toggleClass(els.bankView, "hidden", !isBank);
    toggleClass(els.interviewView, "hidden", !isInterview);
    toggleClass(els.theoryView, "hidden", !isTheory);
    if (isBank) renderBank();
    else if (isInterview) renderInterview();
    else renderTheory();
  }

  function shuffle(items) {
    var copy = items.slice();
    for (var i = copy.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var temp = copy[i];
      copy[i] = copy[j];
      copy[j] = temp;
    }
    return copy;
  }

  function startInterview() {
    var source = interviewSourceQuestions();
    state.interview = shuffle(source).slice(0, Math.min(20, source.length));
    state.current = 0;
    state.answers = [];
    state.answerVisible = false;
    state.showWrongOnly = false;
    els.interviewResult.classList.add("hidden");
    els.interviewResult.innerHTML = "";
    setMode("interview");
    renderInterview();
  }

  function currentItem() {
    return state.interview[state.current];
  }

  function renderProgress() {
    var sourceCount = interviewSourceQuestions().length;
    var total = state.interview.length || Math.min(20, sourceCount);
    var html = "";
    for (var i = 0; i < total; i++) {
      var cls = "progress-step";
      if (i === state.current && state.interview.length && state.current < state.interview.length) cls += " current";
      if (state.answers[i] === true) cls += " right";
      if (state.answers[i] === false) cls += " wrong";
      html += '<button class="' + cls + '" type="button" data-progress-index="' + i + '" title="Вопрос ' + (i + 1) + '" aria-label="Открыть вопрос ' + (i + 1) + '"></button>';
    }
    els.interviewProgress.innerHTML = html;
    bindProgressButtons();
  }

  function bindProgressButtons() {
    var buttons = els.interviewProgress.querySelectorAll(".progress-step");
    for (var i = 0; i < buttons.length; i++) {
      buttons[i].onclick = function () {
        openInterviewQuestion(Number(this.getAttribute("data-progress-index")));
      };
    }
  }

  function openInterviewQuestion(index) {
    if (!state.interview.length || index < 0 || index >= state.interview.length) return;
    state.current = index;
    state.answerVisible = true;
    renderInterview();
  }

  function setInterviewButtons(enabled) {
    els.showInterviewAnswer.disabled = !enabled;
    els.markWrong.disabled = !enabled;
    els.markRight.disabled = !enabled;
  }

  function renderInterview() {
    els.showInterviewAnswer.textContent = state.answerVisible ? "Скрыть ответ" : "Показать ответ";
    var sourceCount = interviewSourceQuestions().length;
    els.shownCount.textContent = state.interview.length || Math.min(20, sourceCount);
    els.totalCount.textContent = questions.length;
    els.interviewTotal.textContent = state.interview.length || Math.min(20, sourceCount);
    renderStats(interviewSourceQuestions());

    if (!state.interview.length) {
      els.interviewCurrent.textContent = "0";
      els.interviewQuestion.textContent = sourceCount ? "Нажмите “Начать 20 вопросов”" : "Нет вопросов по выбранной теме";
      els.interviewMedia.innerHTML = "";
      els.interviewCorrect.textContent = "0";
      els.interviewBadges.innerHTML = "";
      els.interviewAnswer.classList.add("hidden");
      els.interviewAnswer.innerHTML = "";
      renderProgress();
      setInterviewButtons(false);
      return;
    }

    var item = currentItem();
    if (!item) return;

    var correct = 0;
    for (var i = 0; i < state.answers.length; i++) {
      if (state.answers[i]) correct++;
    }

    els.interviewCurrent.textContent = state.current + 1;
    els.interviewCorrect.textContent = correct;
    els.interviewQuestion.textContent = item.q;
    els.interviewMedia.innerHTML = renderQuestionMedia(item);

    var badges = '<span class="badge ' + topicClass(item.topic) + '">' + escapeHtml(item.topic) + '</span>' +
      '<span class="badge">' + escapeHtml(item.level) + '</span>' +
      '<span class="badge type-badge">' + escapeHtml(questionType(item)) + '</span>';
    var tags = normalizedTags(item);
    for (var t = 0; t < tags.length; t++) {
      badges += '<span class="badge' + (isPopularTag(tags[t]) ? ' popular-badge' : '') + '">' + escapeHtml(tags[t]) + '</span>';
    }
    els.interviewBadges.innerHTML = badges;

    if (state.answerVisible) {
      els.interviewAnswer.innerHTML = renderAnswer(item);
      els.interviewAnswer.classList.remove("hidden");
      bindCopyButtons(els.interviewAnswer);
      bindTheoryLinks(els.interviewAnswer);
    } else {
      els.interviewAnswer.innerHTML = "";
      els.interviewAnswer.classList.add("hidden");
    }

    renderProgress();
    setInterviewButtons(true);
  }

  function answerInterview(isRight) {
    if (!state.interview.length || state.current >= state.interview.length) return;
    state.answers[state.current] = isRight;
    state.current = nextUnansweredIndex(state.current + 1);
    state.answerVisible = false;

    if (state.current >= state.interview.length) {
      finishInterview();
    } else {
      renderInterview();
    }
  }

  function nextUnansweredIndex(startIndex) {
    for (var i = startIndex; i < state.interview.length; i++) {
      if (state.answers[i] === undefined) return i;
    }
    for (var j = 0; j < startIndex && j < state.interview.length; j++) {
      if (state.answers[j] === undefined) return j;
    }
    return state.interview.length;
  }

  function finishInterview() {
    var correct = 0;
    for (var i = 0; i < state.answers.length; i++) {
      if (state.answers[i]) correct++;
    }
    var total = state.interview.length;

    els.interviewCorrect.textContent = correct;
    els.interviewCurrent.textContent = total;
    els.interviewQuestion.textContent = "Собеседование завершено";
    els.interviewMedia.innerHTML = "";
    els.interviewBadges.innerHTML = "";
    els.interviewAnswer.classList.add("hidden");
    els.interviewResult.classList.remove("hidden");
    renderInterviewResult();
    setInterviewButtons(false);
    renderProgress();
  }

  function renderInterviewResult() {
    var correct = 0;
    for (var i = 0; i < state.answers.length; i++) {
      if (state.answers[i]) correct++;
    }

    var html = '<div class="result-top">' +
      '<div><strong>Результат: ' + correct + ' из ' + state.interview.length + '</strong>' +
      '<p>Ошибки: ' + (state.interview.length - correct) + '. Ниже выведены вопросы и ответы собеседования.</p></div>' +
      '<label class="check-filter"><input id="showWrongOnly" type="checkbox"' + (state.showWrongOnly ? ' checked' : '') + ' /> Показывать неправильные</label>' +
      '</div><div class="result-list">';

    var shown = 0;
    for (var j = 0; j < state.interview.length; j++) {
      if (state.showWrongOnly && state.answers[j] !== false) continue;
      shown++;
      html += renderResultItem(state.interview[j], j);
    }

    if (!shown) {
      html += '<div class="empty">Неправильных ответов нет.</div>';
    }

    html += '</div>';
    els.interviewResult.innerHTML = html;

    var filter = byId("showWrongOnly");
    if (filter) {
      filter.onchange = function () {
        state.showWrongOnly = this.checked;
        renderInterviewResult();
      };
    }
    bindCopyButtons(els.interviewResult);
    bindTheoryLinks(els.interviewResult);
  }

  function renderResultItem(item, index) {
    var answerClass = state.answers[index] ? "result-answer-right" : "result-answer-wrong";
    var label = state.answers[index] ? "правильно" : "неправильно";
    return '<details class="result-item ' + answerClass + '" open>' +
      '<summary><div class="q-head">' +
      '<span class="q-index">#' + (index + 1) + '</span>' +
      renderQuestionText(item) +
      '<div class="badges"><span class="badge">' + label + '</span></div>' +
      '</div></summary>' +
      '<div class="answer">' + renderAnswer(item) + '</div>' +
      '</details>';
  }

  function theoryFullText(article) {
    var parts = [article.title, article.topic, article.summary || "", (article.tags || []).join(" ")];
    var blocks = article.blocks || [];
    for (var i = 0; i < blocks.length; i++) {
      parts.push(blocks[i].text || blocks[i].code || blocks[i].caption || blocks[i].alt || "");
    }
    var children = article.children || [];
    for (var j = 0; j < children.length; j++) {
      parts.push(theoryFullText(children[j]));
    }
    return parts.join(" ").toLowerCase();
  }

  function filteredTheory() {
    var term = els.theorySearch.value.replace(/^\s+|\s+$/g, "").toLowerCase();
    var topicValues = checkedValues(els.theoryTopic);
    var nodes = flattenTheoryNodes(theory);
    var result = [];
    for (var i = 0; i < nodes.length; i++) {
      if ((!term || theoryFullText(nodes[i]).indexOf(term) !== -1) &&
        matchesAny(topicValues, nodes[i].topic)) {
        result.push(nodes[i]);
      }
    }
    return result;
  }

  function currentTheorySection() {
    return state.activeTheorySectionId ? theoryById(state.activeTheorySectionId) : null;
  }

  function currentTheoryChildren() {
    var section = currentTheorySection();
    return section ? (section.children || []) : theory;
  }

  function visibleTheoryChildren() {
    var term = els.theorySearch.value.replace(/^\s+|\s+$/g, "").toLowerCase();
    if (term) return filteredTheory();

    var children = currentTheoryChildren();
    var topicValues = checkedValues(els.theoryTopic);
    var result = [];
    for (var i = 0; i < children.length; i++) {
      if (matchesAny(topicValues, children[i].topic)) result.push(children[i]);
    }
    return result;
  }

  function renderTheory() {
    if (!theory.length) {
      els.theoryView.innerHTML = '<div class="empty">Материалы теории не загрузились. Проверьте qa-theory.js.</div>';
      els.shownCount.textContent = "0";
      els.totalCount.textContent = "0";
      renderStats([]);
      return;
    }

    var items = visibleTheoryChildren();
    var articleCount = flattenTheoryArticles(theory).length;
    els.shownCount.textContent = items.length;
    els.totalCount.textContent = articleCount;
    renderStats(questions);

    if (state.activeTheoryId) {
      var active = theoryById(state.activeTheoryId);
      if (active) {
        els.theoryView.innerHTML = renderTheoryArticle(active);
        bindCopyButtons(els.theoryView);
        bindTheoryListButtons(els.theoryView);
        return;
      }
      state.activeTheoryId = "";
    }

    if (!items.length) {
      els.theoryView.innerHTML = '<div class="empty">Ничего не найдено. Попробуйте изменить поиск или тему.</div>';
      return;
    }

    var html = renderTheoryBreadcrumbs(state.activeTheorySectionId) + '<div class="theory-list">';
    for (var i = 0; i < items.length; i++) {
      html += renderTheoryNodeCard(items[i]);
    }
    html += '</div>';
    els.theoryView.innerHTML = html;
    bindTheoryListButtons(els.theoryView);
  }

  function renderTheoryNodeCard(node) {
    var isSection = isTheorySection(node);
    var html = '<article class="theory-card' + (isSection ? ' theory-section-card' : '') + '">' +
      '<div class="badges theory-card-badges">' +
      '<span class="badge ' + topicClass(node.topic) + '">' + escapeHtml(node.topic) + '</span>' +
      '<span class="badge">' + (isSection ? 'Раздел' : 'Материал') + '</span>';
    var tags = node.tags || [];
    for (var i = 0; i < tags.length && i < 3; i++) {
      html += '<span class="badge">' + escapeHtml(tags[i]) + '</span>';
    }
    html += '</div>' +
      '<h2>' + escapeHtml(node.title) + '</h2>' +
      '<p>' + escapeHtml(node.summary || "") + '</p>' +
      '<button class="' + (isSection ? 'open-theory-section' : 'open-theory') + '" type="button" data-theory-id="' + escapeHtml(node.id) + '">' + (isSection ? 'Открыть раздел' : 'Открыть') + '</button>' +
      '</article>';
    return html;
  }

  function renderTheoryArticle(article) {
    var found = findTheoryNode(article.id);
    var html = '<article class="theory-page">' +
      renderTheoryBreadcrumbs(article.id) +
      '<button class="open-theory-list" type="button" data-theory-id="' + escapeHtml(found.parents.length ? found.parents[found.parents.length - 1].id : "") + '">Назад</button>' +
      '<div class="badges theory-card-badges"><span class="badge ' + topicClass(article.topic) + '">' + escapeHtml(article.topic) + '</span></div>' +
      '<h2>' + escapeHtml(article.title) + '</h2>';
    if (article.summary) html += '<p class="theory-summary">' + escapeHtml(article.summary) + '</p>';

    var blocks = article.blocks || [];
    for (var i = 0; i < blocks.length; i++) {
      html += renderTheoryBlock(blocks[i]);
    }
    html += '</article>';
    return html;
  }

  function renderTheoryBreadcrumbs(activeId) {
    var path = activeId ? findTheoryNode(activeId).parents.slice() : [];
    var active = activeId ? theoryById(activeId) : null;
    if (active) path.push(active);

    var html = '<nav class="theory-breadcrumbs" aria-label="Путь теории">' +
      '<button class="theory-crumb" type="button" data-theory-id="">Теория</button>';
    for (var i = 0; i < path.length; i++) {
      html += '<span>/</span><button class="theory-crumb" type="button" data-theory-id="' + escapeHtml(path[i].id) + '">' + escapeHtml(path[i].title) + '</button>';
    }
    html += '</nav>';
    return html;
  }

  function renderTheoryBlock(block) {
    if (block.type === "code") return renderCode(block.code || "");
    if (block.type === "image") return renderMedia([block]);
    if (block.type === "h2") return '<h3>' + escapeHtml(block.text || "") + '</h3>';
    if (block.type === "list") {
      var html = "<ul>";
      var items = block.items || [];
      for (var i = 0; i < items.length; i++) html += "<li>" + escapeHtml(items[i]) + "</li>";
      html += "</ul>";
      return html;
    }
    return "<p>" + escapeHtml(block.text || "") + "</p>";
  }

  function openTheory(id) {
    state.activeTheoryId = id;
    state.activeTheorySectionId = "";
    setMode("theory");
  }

  function openTheorySection(id) {
    state.activeTheoryId = "";
    state.activeTheorySectionId = id || "";
    setMode("theory");
  }

  function showTheoryList() {
    state.activeTheoryId = "";
    state.activeTheorySectionId = "";
    renderTheory();
  }

  function bindTheoryListButtons(root) {
    var openButtons = root.querySelectorAll(".open-theory");
    for (var i = 0; i < openButtons.length; i++) {
      openButtons[i].onclick = function () {
        openTheory(this.getAttribute("data-theory-id"));
      };
    }

    var sectionButtons = root.querySelectorAll(".open-theory-section");
    for (var s = 0; s < sectionButtons.length; s++) {
      sectionButtons[s].onclick = function () {
        openTheorySection(this.getAttribute("data-theory-id"));
      };
    }

    var listButtons = root.querySelectorAll(".open-theory-list");
    for (var j = 0; j < listButtons.length; j++) {
      listButtons[j].onclick = function () {
        openTheorySection(this.getAttribute("data-theory-id"));
      };
    }

    var crumbs = root.querySelectorAll(".theory-crumb");
    for (var c = 0; c < crumbs.length; c++) {
      crumbs[c].onclick = function () {
        var id = this.getAttribute("data-theory-id");
        var node = id ? theoryById(id) : null;
        if (!id) showTheoryList();
        else if (isTheoryArticle(node)) openTheory(id);
        else openTheorySection(id);
      };
    }
  }

  function bindEvents() {
    els.bankTab.onclick = function () { setMode("bank"); };
    els.interviewTab.onclick = function () { setMode("interview"); };
    els.theoryTab.onclick = function () { setMode("theory"); };
    byId("showTheoryList").onclick = showTheoryList;
    byId("startInterview").onclick = startInterview;
    byId("restartInterview").onclick = startInterview;
    els.interviewSearch.oninput = renderInterviewFilterPreview;
    bindCheckboxGroup(els.interviewTopic, renderInterviewFilterPreview);
    bindCheckboxGroup(els.interviewLevel, renderInterviewFilterPreview);
    bindCheckboxGroup(els.interviewQuestionType, renderInterviewFilterPreview);
    bindCheckboxGroup(els.interviewHasCode, renderInterviewFilterPreview);
    els.showInterviewAnswer.onclick = function () {
      state.answerVisible = !state.answerVisible;
      renderInterview();
    };
    els.markWrong.onclick = function () { answerInterview(false); };
    els.markRight.onclick = function () { answerInterview(true); };

    els.search.oninput = renderBank;
    bindCheckboxGroup(els.topic, renderBank);
    bindCheckboxGroup(els.level, renderBank);
    bindCheckboxGroup(els.questionType, renderBank);
    bindCheckboxGroup(els.hasCode, renderBank);
    els.theorySearch.oninput = function () {
      state.activeTheoryId = "";
      if (els.theorySearch.value.replace(/^\s+|\s+$/g, "")) state.activeTheorySectionId = "";
      renderTheory();
    };
    bindCheckboxGroup(els.theoryTopic, function () {
      state.activeTheoryId = "";
      state.activeTheorySectionId = "";
      renderTheory();
    });

    byId("expandAll").onclick = function () {
      var details = document.querySelectorAll("#bankView details");
      for (var i = 0; i < details.length; i++) details[i].open = true;
    };

    byId("collapseAll").onclick = function () {
      var details = document.querySelectorAll("#bankView details");
      for (var i = 0; i < details.length; i++) details[i].open = false;
    };

    byId("randomQuestion").onclick = function () {
      var details = document.querySelectorAll("#bankView details");
      if (!details.length) return;
      for (var i = 0; i < details.length; i++) {
        details[i].open = false;
        details[i].classList.remove("index-highlight");
      }
      var item = details[Math.floor(Math.random() * details.length)];
      item.classList.add("index-highlight");
      item.scrollIntoView({ behavior: "smooth", block: "center" });
    };
  }

  function renderInterviewFilterPreview() {
    if (!state.interview.length) renderInterview();
  }

  function bindCheckboxGroup(group, handler) {
    var inputs = group.querySelectorAll("input[type='checkbox']");
    for (var i = 0; i < inputs.length; i++) inputs[i].onchange = handler;
  }

  function clearCheckboxGroup(group) {
    var inputs = group.querySelectorAll("input[type='checkbox']");
    for (var i = 0; i < inputs.length; i++) inputs[i].checked = false;
  }

  function boot() {
    try {
      if (!questions.length) {
        els.bankView.innerHTML = '<div class="empty">База вопросов не загрузилась. Проверьте qa-data.js.</div>';
        return;
      }
      els.search.value = "";
      clearCheckboxGroup(els.topic);
      clearCheckboxGroup(els.level);
      clearCheckboxGroup(els.questionType);
      clearCheckboxGroup(els.hasCode);
      els.interviewSearch.value = "";
      clearCheckboxGroup(els.interviewTopic);
      clearCheckboxGroup(els.interviewLevel);
      clearCheckboxGroup(els.interviewQuestionType);
      clearCheckboxGroup(els.interviewHasCode);
      els.theorySearch.value = "";
      clearCheckboxGroup(els.theoryTopic);
      els.interviewTotal.textContent = Math.min(20, interviewSourceQuestions().length);
      bindEvents();
      renderBank();
    } catch (error) {
      els.bankView.innerHTML = '<div class="empty">Ошибка приложения: ' + escapeHtml(error.message || error) + '</div>';
    }
  }

  boot();
})();
