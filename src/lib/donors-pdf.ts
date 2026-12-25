import type { DonorSearch } from './queries';
import type { Donor } from './types';
import { formatDate, plural, today } from './format';

const WIDTH = 1240; // A4 at 150 dpi
const HEIGHT = 1754;
const MARGIN = 90;
const ROW = 74;
const COLUMNS = [
  { title: 'Name', x: MARGIN + 24 },
  { title: 'Blood group', x: 620 },
  { title: 'Upazila', x: 800 },
  { title: 'District', x: 1000 },
];

/** Shortens a text that is wider than its column. */
function fit(context: CanvasRenderingContext2D, text: string, width: number) {
  if (context.measureText(text).width <= width) return text;
  let short = text;
  while (short && context.measureText(`${short}...`).width > width) short = short.slice(0, -1);
  return `${short}...`;
}

/**
 * Saves the search result as a PDF. The pages are drawn on a canvas first,
 * because the fonts inside PDF tools cannot write Bangla names.
 */
export async function downloadDonors(donors: Donor[], search: DonorSearch) {
  const { jsPDF } = await import('jspdf');
  await document.fonts.ready;
  const font = getComputedStyle(document.body).fontFamily;
  const pdf = new jsPDF({ unit: 'px', format: [WIDTH, HEIGHT], hotfixes: ['px_scaling'] });
  const perPage = Math.floor((HEIGHT - 420) / ROW);
  const pages = Math.ceil(donors.length / perPage);

  for (let page = 0; page < pages; page++) {
    const canvas = document.createElement('canvas');
    canvas.width = WIDTH;
    canvas.height = HEIGHT;
    const context = canvas.getContext('2d')!;
    const write = (text: string, x: number, y: number, size: number, color: string, weight = 400) => {
      context.font = `${weight} ${size}px ${font}`;
      context.fillStyle = color;
      context.fillText(text, x, y);
    };
    context.fillStyle = '#ffffff';
    context.fillRect(0, 0, WIDTH, HEIGHT);
    context.fillStyle = '#4a0b19';
    context.fillRect(0, 0, WIDTH, 150);
    write('Ekbag', MARGIN, 94, 50, '#ffffff', 700);
    context.textAlign = 'right';
    write(formatDate(today()), WIDTH - MARGIN, 90, 26, '#f0c9d0');
    context.textAlign = 'left';
    write(`${search.bloodGroup} donors in ${search.upazila}, ${search.district}`, MARGIN, 236, 40, '#161a23', 600);
    write(`${plural(donors.length, 'donor', 'donors')} found`, MARGIN, 280, 26, '#535b6a');

    let y = 320;
    context.fillStyle = '#f5f6f8';
    context.fillRect(MARGIN, y, WIDTH - MARGIN * 2, 60);
    COLUMNS.forEach((column) => write(column.title, column.x, y + 39, 24, '#535b6a', 600));
    y += 60;

    for (const donor of donors.slice(page * perPage, (page + 1) * perPage)) {
      const middle = y + ROW / 2 + 9;
      context.font = `600 27px ${font}`;
      write(fit(context, donor.name, 470), COLUMNS[0]!.x, middle, 27, '#161a23', 600);
      write(donor.bloodGroup, COLUMNS[1]!.x, middle, 27, '#b01630', 700);
      context.font = `400 27px ${font}`;
      write(fit(context, donor.upazila, 185), COLUMNS[2]!.x, middle, 27, '#161a23');
      write(fit(context, donor.district, 145), COLUMNS[3]!.x, middle, 27, '#161a23');
      y += ROW;
      context.fillStyle = '#e2e5ea';
      context.fillRect(MARGIN, y - 1, WIDTH - MARGIN * 2, 1);
    }
    write('Donor emails stay private. Post a request on Ekbag to reach them.', MARGIN, HEIGHT - 50, 22, '#535b6a');
    context.textAlign = 'right';
    write(`Page ${page + 1} of ${pages}`, WIDTH - MARGIN, HEIGHT - 50, 22, '#535b6a');

    if (page > 0) pdf.addPage([WIDTH, HEIGHT]);
    pdf.addImage(canvas.toDataURL('image/jpeg', 0.92), 'JPEG', 0, 0, WIDTH, HEIGHT);
  }
  pdf.save(`ekbag-donors-${search.bloodGroup}-${search.upazila}.pdf`.toLowerCase().replace(/\s+/g, '-'));
}
