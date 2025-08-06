import { v4 as uuidv4 } from "uuid";
import { faker } from "@faker-js/faker";

export function generateMessages(count = Math.floor(Math.random() * 5)) {
  const messages = [];
  for (let i = 0; i < count; i++) {
    const received =
      Math.floor(Date.now() / 1000) - Math.floor(Math.random() * 86400);
    messages.push({
      id: uuidv4(),
      from: faker.internet.email(),
      subject: faker.lorem.sentence().substring(0, 50),
      body: faker.lorem.paragraph(),
      received: received,
    });
  }
  return messages;
}
