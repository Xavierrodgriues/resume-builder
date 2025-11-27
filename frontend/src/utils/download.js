export const downloadResumeAsHtml = (content, filename = 'resume') => {
  if (!content) return;

  const htmlTemplate = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1" />
  <script src="https://cdn.tailwindcss.com"></script>
  <style>
    body { font-family: 'Inter', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; }
    @media print {
      body { margin: 0; padding: 0; }
      @page { margin: 0.5in; }
    }
  </style>
</head>
<body class="bg-white text-gray-900">
${content}
</body>
</html>`;

  const blob = new Blob([htmlTemplate], { type: 'text/html' });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = `${filename.replace(/\s+/g, '-').toLowerCase() || 'resume'}.html`;
  anchor.click();
  URL.revokeObjectURL(url);
};

export const downloadResumeAsTxt = (content, filename = 'resume') => {
  if (!content) return;

  // Create a temporary div to extract text content
  const tempDiv = document.createElement('div');
  tempDiv.innerHTML = content;
  const textContent = tempDiv.innerText || tempDiv.textContent || '';

  const blob = new Blob([textContent], { type: 'text/plain' });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = `${filename.replace(/\s+/g, '-').toLowerCase() || 'resume'}.txt`;
  anchor.click();
  URL.revokeObjectURL(url);
};

export const printResumeAsPdf = (content) => {
  if (!content) return;

  const printWindow = window.open('', '_blank');
  if (!printWindow) {
    alert('Please allow pop-ups to print your resume');
    return;
  }

  const htmlTemplate = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1" />
  <script src="https://cdn.tailwindcss.com"></script>
  <style>
    body { font-family: 'Inter', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; }
    @media print {
      body { margin: 0; padding: 0; }
      @page { margin: 0.5in; size: letter; }
    }
  </style>
</head>
<body class="bg-white text-gray-900">
${content}
</body>
</html>`;

  printWindow.document.write(htmlTemplate);
  printWindow.document.close();
  printWindow.onload = () => {
    printWindow.print();
  };
};

