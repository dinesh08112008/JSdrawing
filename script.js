const canvas = document.getElementById('drawingCanvas');
const ctx = canvas.getContext('2d');

// UI Elements
const toolButtons = document.querySelectorAll('.tool-btn');
const colorPicker = document.getElementById('colorPicker');
const lineWidthSlider = document.getElementById('lineWidth');
const widthValueDisplay = document.getElementById('widthValue');
const clearBtn = document.getElementById('clearBtn');

// Drawing State Variables
let isDrawing = false;
let currentTool = 'brush';
let currentColor = '#000000';
let currentWidth = 5;
let startX, startY;
let canvasSnapshot;

// Initialize Canvas Background to White
window.addEventListener('load', () => {
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
});

// Tool Selection Handling
toolButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelector('.tool-btn.active').classList.remove('active');
        btn.classList.add('active');
        currentTool = btn.dataset.tool;
    });
});

// Color & Width Handling
colorPicker.addEventListener('change', (e) => {
    currentColor = e.target.value;
});

lineWidthSlider.addEventListener('input', (e) => {
    currentWidth = e.target.value;
    widthValueDisplay.textContent = currentWidth;
});

// Clear Canvas
clearBtn.addEventListener('click', () => {
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
});

// Start Drawing
canvas.addEventListener('mousedown', (e) => {
    isDrawing = true;
    startX = e.offsetX;
    startY = e.offsetY;

    ctx.beginPath();
    ctx.lineWidth = currentWidth;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.strokeStyle = currentTool === 'eraser' ? '#ffffff' : currentColor;

    // Save current canvas state for smooth shape previews
    canvasSnapshot = ctx.getImageData(0, 0, canvas.width, canvas.height);
});

// Drawing in Progress
canvas.addEventListener('mousemove', (e) => {
    if (!isDrawing) return;

    const currentX = e.offsetX;
    const currentY = e.offsetY;

    if (currentTool === 'brush' || currentTool === 'eraser') {
        ctx.lineTo(currentX, currentY);
        ctx.stroke();
    } else {
        // Restore canvas to prevent trailing duplicates while dragging shapes
        ctx.putImageData(canvasSnapshot, 0, 0);
        drawShape(startX, startY, currentX, currentY);
    }
});

// Stop Drawing
canvas.addEventListener('mouseup', () => {
    isDrawing = false;
    ctx.closePath();
});

canvas.addEventListener('mouseout', () => {
    isDrawing = false;
});

// Shape Drawing Helper Function
function drawShape(x1, y1, x2, y2) {
    ctx.beginPath();
    ctx.lineWidth = currentWidth;
    ctx.strokeStyle = currentColor;

    if (currentTool === 'line') {
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.stroke();
    } else if (currentTool === 'rectangle') {
        const width = x2 - x1;
        const height = y2 - y1;
        ctx.strokeRect(x1, y1, width, height);
    } else if (currentTool === 'circle') {
        // Calculate radius using distance formula
        const radius = Math.sqrt(Math.pow(x2 - x1, 2) + Math.pow(y2 - y1, 2));
        ctx.arc(x1, y1, radius, 0, 2 * Math.PI);
        ctx.stroke();
    }
}