# UK ANPR Scanner - Local OCR

A web-based UK number plate (ANPR - Automatic Number Plate Recognition) scanner that uses local OCR processing without requiring external APIs.

## Features

- **Local OCR Processing**: Uses Tesseract.js to perform OCR entirely in the browser - no external API calls needed
- **UK Plate Validation**: Supports all UK number plate formats:
  - Current format (2001-present): AB12 CDE
  - Prefix format (1983-2001): A123 BCD
  - Suffix format (1963-1983): ABC 123D
  - Dateless (pre-1963): ABC 123
- **Image Preprocessing**: Automatically enhances images for better OCR accuracy
- **Manual Entry**: Fallback option to manually enter plates if OCR fails
- **Multi-Scan Sessions**: Scan multiple plates in a single session
- **Data Export**: Send collected data to Zapier webhook
- **Mobile-Friendly**: Responsive design that works on all devices
- **Camera Support**: Uses device camera with automatic environment camera selection

## How It Works

1. **Image Capture**: Uses device camera to capture number plate photos
2. **Preprocessing**: Converts image to grayscale, increases contrast, and applies thresholding
3. **OCR Processing**: Tesseract.js recognizes text from the preprocessed image
4. **Text Extraction**: Extracts and cleans plate text, correcting common OCR mistakes
5. **Validation**: Validates against UK number plate format patterns
6. **Confirmation**: User confirms or rejects the detected plate
7. **Data Collection**: Stores plates with timestamps
8. **Export**: Sends collected data to Zapier for further processing

## Technologies Used

- **Tesseract.js v5**: JavaScript port of the Tesseract OCR engine
- **HTML5 Canvas API**: For image preprocessing
- **MediaDevices API**: For camera access
- **Netlify Functions**: For serverless webhook forwarding

## Setup & Deployment

### Local Development

1. Clone the repository
2. Open `index.html` in a modern browser
3. Allow camera permissions when prompted
4. Start scanning

### Netlify Deployment

1. Push to your repository
2. Connect repository to Netlify
3. Set build settings:
   - Build command: (none)
   - Publish directory: `.`
4. Deploy

The `netlify.toml` file is already configured to use Netlify Functions.

## Usage

1. **Start Session**:
   - Enter your name
   - Select a location from the dropdown
   - Click "Start Scanning"

2. **Scan Plates**:
   - Point camera at number plate
   - Click "Capture Plate"
   - Wait for OCR processing (shows progress)
   - Confirm or reject the detected plate

3. **Manual Entry** (if OCR fails):
   - Click "Manual Entry"
   - Type the plate number
   - Click "Submit"

4. **Complete Session**:
   - Click "Complete" when done scanning
   - Review the summary
   - Click "Send to Zapier" to export data

## Configuration

### Locations

Edit the location dropdown in `index.html`:

```html
<select id="location">
  <option value="">Choose location...</option>
  <option value="Location 1">Location 1</option>
  <option value="Location 2">Location 2</option>
</select>
```

### Zapier Webhook

Update the webhook URL in `netlify/functions/send-to-zapier.js`:

```javascript
const zapierUrl = "https://hooks.zapier.com/hooks/catch/YOUR_WEBHOOK_ID/";
```

## OCR Accuracy Tips

For best results:

- Ensure good lighting
- Hold camera steady
- Keep plate centered and in focus
- Avoid glare and reflections
- Position camera parallel to plate
- Fill frame with the plate

## Browser Compatibility

- Chrome/Edge: Full support
- Firefox: Full support
- Safari: Full support (iOS 14.3+)
- Opera: Full support

Requires HTTPS for camera access (except localhost).

## Privacy & Security

- All OCR processing happens locally in the browser
- No images are sent to external servers
- No data is stored permanently (session-based only)
- Zapier webhook is the only external connection

## Troubleshooting

**OCR not working:**
- Check camera permissions
- Ensure good lighting
- Try manual entry as fallback

**Camera not starting:**
- Check browser permissions
- Try a different browser
- Ensure HTTPS connection

**Low accuracy:**
- Clean the number plate
- Improve lighting conditions
- Hold camera closer/steadier
- Use manual entry mode

## License

MIT License

## Contributing

Contributions welcome! Please open an issue or submit a pull request.

## Acknowledgments

- [Tesseract.js](https://tesseract.projectnaptha.com/) for the OCR engine
- UK DVLA for number plate format specifications
