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
summary: Видеоредактор, который я сделал для жены. Загружаешь видео «в камеру», Danamic распознаёт речь и ставит субтитры так, чтобы они не закрывали лицо. Всё считается в браузере.
tags: AI, видео, личное
---

Моя жена Дана снимает много коротких видео «в камеру» на русском, иногда на казахском, и монтирует их сама, но результат не всегда получался таким, как хотелось. Я решил собрать ей свой инструмент.

Danamic — веб-редактор для таких роликов. Загружаешь MP4 или MOV, он распознаёт речь, ставит субтитры и отдаёт готовое видео. Название собрано из «Дана», dynamic и mic.

## Что было важно

- **Лицо всегда открыто.** Danamic находит лицо в кадре и ставит субтитры так, чтобы они его не закрывали. Если лицо не нашлось, его можно отметить вручную до монтажа.
- **Камера держит говорящего.** Кадр слегка приближается и следует за лицом, а субтитры стоят на одном расстоянии от него.
- **Спокойный текст.** Один шрифт и почти один размер. Слова появляются точно по таймингу, а выделяются те, на которые падает интонация.
- **Видео не уходит с устройства.** Распознавание речи и поиск лица работают прямо в браузере, на сервер ничего не загружается.

## Как я его делал

Начал с референса: посмотрел, как устроены AI-редакторы для talking-head видео, и выбрал, что из этого нужно Дане. Сначала это был инструмент только для неё, потом я выложил его по ссылке, чтобы им могли пользоваться и другие.

Дальше шёл короткими итерациями и проверял каждую версию на настоящем ролике Даны. Новые версии сначала живут на тестовой ссылке, а в рабочую попадают, когда я их проверю.

**Кто что делал.** Требования, сценарии и решения по интерфейсу мои. Код я писал вместе с Claude.

## Где проект сейчас

Danamic работает и открыт по ссылке. Лучше всего подходят ролики до трёх минут. Сейчас работаю над эффектами: карточки, вставки и текст за спиной говорящего.

<!-- en -->

My wife Dana films a lot of short talking-head videos, in Russian and sometimes in Kazakh, and edits them herself, but the result wasn't always what she wanted. I decided to build her a tool of her own.

Danamic is a web editor for these videos. You upload an MP4 or MOV, it recognises the speech, adds captions and gives you the finished video. The name comes from Dana, dynamic and mic.

## What mattered

- **The face stays clear.** Danamic finds the face in the frame and places captions so they never cover it. If it can't find the face, you can mark it by hand before editing.
- **The camera holds the speaker.** The frame zooms in slightly and follows the face, and captions stay at the same distance from it.
- **Calm text.** One font and nearly one size. Words appear exactly on time, and the ones that carry the intonation are highlighted.
- **The video stays on the device.** Speech recognition and face tracking run right in the browser; nothing is uploaded to a server.

## How I built it

I started from a reference: I looked at how AI editors for talking-head video work and picked what Dana actually needed. At first it was a tool just for her; later I put it online so others could use it too.

Then I worked in short iterations, checking every version on one of Dana's real videos. New versions live on a test link first and reach the main one only after I check them.

**Who did what.** The requirements, scenarios and interface decisions are mine. I wrote the code with Claude.

## Where the project is now

Danamic works and is open at the link. It works best with videos up to three minutes. I'm now working on effects: cards, inserts and text behind the speaker.
