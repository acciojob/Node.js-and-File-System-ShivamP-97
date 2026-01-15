const fs = require('fs');
const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

rl.question('Enter the filename: ', (filename) => {
  rl.question('Enter the word to remove: ', (word) => {
    fs.readFile(filename, 'utf8', (err, data) => {
      if (err) {
        console.error('Error reading file:', err.message);
        rl.close();
        return;
      }

      // Remove all occurrences (case-insensitive) of the word
      const regex = new RegExp(`\\b${word}\\b`, 'gi');
      let updatedData = data.replace(regex, '');

      // Remove extra spaces and trim
      updatedData = updatedData.replace(/\s+/g, ' ').trim();

      fs.writeFile(filename, updatedData, 'utf8', (err) => {
        if (err) {
          console.error('Error writing file:', err.message);
        } else {
          console.log(`All occurrences of "${word}" have been removed from ${filename}`);
        }
        rl.close();
      });
    });
  });
});
