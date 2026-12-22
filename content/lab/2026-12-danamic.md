---
title: Danamic — субтитры, которые не закрывают лицо
date: 2026-12
type: project
title_en: Danamic — captions that never cover the face
summary_en: A video editor I built for my wife. Upload a talking-head video and Danamic recognises the speech and adds captions that stay clear of the speaker’s face. Everything runs in the browser.
status_en: Beta
tags_en: AI, video, personal
lang: ru
status: Бета
link: https://danamic.work-iskendir.workers.dev
cover: img/lab/danamic-start.jpg
cover_alt: Стартовый экран Danamic: загрузите видео «в камеру», и редактор поставит субтитры, которые не закрывают лицо
cover_alt_en: The Danamic start screen: upload a talking-head video and the editor adds captions that don’t cover the face
summary: Видеоредактор, который я сделал для жены. Загружаешь видео «в камеру», Danamic распознаёт речь и ставит субтитры так, чтобы они не закрывали лицо. Всё считается в браузере.
tags: AI, видео, личное
---

Моя жена Дана снимает много коротких видео «в камеру» на русском, иногда на казахском, и монтирует их сама, но результат не всегда получался таким, как хотелось. Я решил собрать ей свой инструмент.

Danamic — веб-редактор для таких роликов. Загружаешь MP4 или MOV, он распознаёт речь, ставит субтитры и отдаёт готовое видео. Название собрано из «Дана», dynamic и mic.

::: brief Коротко
Что: веб-редактор talking-head видео с автоматическими субтитрами
Для кого: сначала только для жены, потом открыл по ссылке для всех
Проблема: монтаж роликов «в камеру» давал не тот результат, которого хотелось
Решение: редактор находит лицо, держит его в кадре и ставит субтитры на одном расстоянии от него
Моя роль: требования, сценарии, интерфейс, проверка на настоящих роликах; код вместе с Claude
Статус: бета, работает по ссылке
:::

{{demo}}

## Проблема

В ролике «в камеру» главное — лицо и голос. Субтитры нужны, но их легко поставить так, что они закроют лицо или начнут спорить с ним за внимание. Дане нужен был спокойный текст, который точно попадает в речь и не мешает смотреть на человека.

## Гипотеза

Если редактор сам найдёт лицо и будет строить субтитры от него, двигать их вручную в каждом кадре не придётся. Тогда монтаж сводится к трём шагам: загрузить видео, проверить текст, скачать результат.

## Решение

- **Лицо всегда открыто.** Danamic находит лицо в кадре и ставит субтитры так, чтобы они его не закрывали. Если лицо не нашлось, его можно отметить вручную до монтажа.
- **Камера держит говорящего.** Кадр слегка приближается и следует за лицом, а субтитры стоят на одном расстоянии от него.
- **Спокойный текст.** Один шрифт и почти один размер. Слова появляются точно по таймингу, а выделяются те, на которые падает интонация.
- **Видео не уходит с устройства.** Распознавание речи и поиск лица работают прямо в браузере, на сервер ничего не загружается.

## Как строили

::: steps
**Референс.** Посмотрел, как устроены AI-редакторы для talking-head видео, и выбрал, что из этого нужно Дане.
**Распознавание в браузере.** Модель Whisper работает прямо на странице и отдаёт время каждого слова. Так субтитры попадают в речь.
**Поиск лица.** Модель MediaPipe находит лицо в кадре. От его положения считаются и приближение камеры, и место субтитров.
**Стили и правки.** Несколько стилей субтитров на одной раскладке, правка слов, обрезка и вырезание кусков, отмена и повтор, библиотека проектов.
**Быстрый экспорт.** Готовый MP4 собирается прямо в браузере.
**Имя и дизайн.** Рабочее название было «Монтаж», потом Danaline. Остановился на Danamic, с логотипом и своей дизайн-системой.
:::

Новые версии сначала живут на тестовой ссылке, а в рабочую попадают, когда я проверю их на настоящем ролике Даны.

**Кто что делал.** Требования, сценарии и решения по интерфейсу мои. Код я писал вместе с Claude.

## Где проект сейчас

Danamic работает и открыт по ссылке. Лучше всего подходят ролики до трёх минут. Видео, распознанный текст и проекты остаются в браузере пользователя. Сейчас работаю над эффектами: карточки, вставки и текст за спиной говорящего.

::: callout Попробовать
Откройте [Danamic](https://danamic.work-iskendir.workers.dev), загрузите ролик «в камеру» до трёх минут и посмотрите, куда встанут субтитры.
:::

<!-- en -->

My wife Dana films a lot of short talking-head videos, in Russian and sometimes in Kazakh, and edits them herself, but the result wasn't always what she wanted. I decided to build her a tool of her own.

Danamic is a web editor for these videos. You upload an MP4 or MOV, it recognises the speech, adds captions and gives you the finished video. The name comes from Dana, dynamic and mic.

::: brief In short
What: a web editor for talking-head videos with automatic captions
For whom: first only for my wife, then opened to everyone by link
Problem: editing talking-head videos didn't give the result she wanted
Solution: the editor finds the face, keeps it in frame and places captions at a constant distance from it
My role: requirements, scenarios, interface, testing on real videos; code written with Claude
Status: beta, live at the link
:::

{{demo}}

## The problem

In a talking-head video the face and the voice matter most. Captions are needed, but it is easy to place them so they cover the face or compete with it for attention. Dana needed calm text that lands exactly on the speech and doesn't get in the way of the person.

## The hypothesis

If the editor finds the face itself and builds the captions around it, nobody has to move them by hand in every shot. Editing then comes down to three steps: upload the video, check the text, download the result.

## The solution

- **The face stays clear.** Danamic finds the face in the frame and places captions so they never cover it. If it can't find the face, you can mark it by hand before editing.
- **The camera holds the speaker.** The frame zooms in slightly and follows the face, and captions stay at the same distance from it.
- **Calm text.** One font and nearly one size. Words appear exactly on time, and the ones that carry the intonation are highlighted.
- **The video stays on the device.** Speech recognition and face tracking run right in the browser; nothing is uploaded to a server.

## How it was built

::: steps
**A reference.** I looked at how AI editors for talking-head video work and picked what Dana needed.
**Recognition in the browser.** A Whisper model runs right on the page and returns the time of every word. That is how captions land on the speech.
**Face tracking.** A MediaPipe model finds the face in the frame. Both the camera zoom and the caption position are calculated from it.
**Styles and edits.** Several caption styles on one layout, word editing, trimming and cutting segments, undo and redo, a project library.
**Fast export.** The finished MP4 is assembled right in the browser.
**Name and design.** The working title was “Montazh”, then Danaline. I settled on Danamic, with a logo and its own design system.
:::

New versions live on a test link first and reach the main one only after I check them on one of Dana's real videos.

**Who did what.** The requirements, scenarios and interface decisions are mine. I wrote the code with Claude.

## Where the project is now

Danamic works and is open at the link. It works best with videos up to three minutes. The video, the recognised text and the projects stay in the user's browser. I'm now working on effects: cards, inserts and text behind the speaker.

::: callout Try it
Open [Danamic](https://danamic.work-iskendir.workers.dev), upload a talking-head video of up to three minutes and see where the captions land.
:::
