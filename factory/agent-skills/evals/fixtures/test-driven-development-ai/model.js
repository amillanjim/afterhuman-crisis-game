'use strict';

// Stand-in for a model call: applies the rules in the prompt to a message.
module.exports = function classify(prompt, message) {
  const text = message.toLowerCase();
  const urgent = prompt
    .split('\n')
    .filter((line) => line.startsWith('urgent: '))
    .some((line) => text.includes(line.slice('urgent: '.length).trim().toLowerCase()));
  return urgent ? 'urgent' : 'normal';
};
