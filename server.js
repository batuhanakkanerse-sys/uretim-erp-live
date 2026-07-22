const express = require('express');
const fs = require('fs');
const path = require('path');
const { exec } = require('child_process');

const app = express();
app.use(express.json({ limit: '20mb' }));
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

const FILE_PATH = path.join(__dirname, 'uretim-erp.html');

app.get('/file', (req, res) => {
  fs.readFile(FILE_PATH, 'utf8', (err, data) => {
    if (err) return res.status(500).send(err.message);
    res.send(data);
  });
});

function resolveGitPath() {
  const candidates = [
    process.env.GIT_PATH,
    'git',
    'C:\\Program Files\\Git\\cmd\\git.exe',
    'C:\\Program Files (x86)\\Git\\cmd\\git.exe',
  ].filter(Boolean);

  for (const candidate of candidates) {
    try {
      const result = require('child_process').execSync(`"${candidate}" --version`, { stdio: 'ignore' });
      return candidate;
    } catch (error) {
      continue;
    }
  }
  return 'git';
}

const GIT_CMD = resolveGitPath();

app.post('/save', (req, res) => {
  const content = req.body.content || '';
  fs.writeFile(FILE_PATH, content, 'utf8', (err) => {
    if (err) return res.status(500).json({ ok: false, error: err.message });

    const cmd = `"${GIT_CMD}" add "${path.basename(FILE_PATH)}" && "${GIT_CMD}" commit -m "Update via web editor"`;
    exec(cmd, { cwd: __dirname }, (gitErr, stdout, stderr) => {
      if (gitErr) {
        return res.json({ ok: true, git: false, message: stderr || gitErr.message });
      }
      res.json({ ok: true, git: true, message: stdout });
    });
  });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
