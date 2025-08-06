import { ajax } from "rxjs/ajax";
import { interval } from "rxjs";
import { switchMap, map, catchError } from "rxjs/operators";
import "./styles.css";

const API_URL = "http://localhost:3000/messages/unread";
const tableBody = document.querySelector("#messages tbody");

function formatTimestamp(timestamp) {
  const date = new Date(timestamp * 1000);
  const hours = String(date.getHours()).padStart(2, "0");
  const minutes = String(date.getMinutes()).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const year = date.getFullYear();
  return `${hours}:${minutes} ${day}.${month}.${year}`;
}

function truncate(str, len = 15) {
  return str.length > len ? str.substring(0, len) + "..." : str;
}

function addMessagesToTable(messages) {
  messages.forEach((msg) => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${msg.from}</td>
      <td>${truncate(msg.subject)}</td>
      <td>${formatTimestamp(msg.received)}</td>
    `;
    tableBody.prepend(row);
  });
}

interval(5000)
  .pipe(
    switchMap(() =>
      ajax.getJSON(API_URL).pipe(
        map((response) => response.messages || []),
        catchError((err) => {
          console.warn("Ошибка при запросе:", err);
          return [];
        })
      )
    )
  )
  .subscribe({
    next: (messages) => {
      if (Array.isArray(messages) && messages.length > 0) {
        addMessagesToTable(messages);
      }
    },
    error: (err) => {
      console.error("Неожиданная ошибка в потоке:", err);
    },
  });
