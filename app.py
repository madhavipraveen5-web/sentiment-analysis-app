from flask import Flask, request, jsonify, render_template
from textblob import TextBlob

app = Flask(__name__)

# This route serves the HTML page
@app.route('/')
def home():
    return render_template('index.html')

# This route handles the sentiment analysis logic
@app.route('/analyze', methods=['POST'])
def analyze():
    data = request.json
    text = data.get('text', '')
    
    if not text:
        return jsonify({'error': 'No text provided'}), 400
        
    # Analyze the sentiment using TextBlob
    blob = TextBlob(text)
    polarity = blob.sentiment.polarity
    
    # Determine if it is positive, negative, or neutral
    if polarity > 0:
        sentiment = 'Positive'
    elif polarity < 0:
        sentiment = 'Negative'
    else:
        sentiment = 'Neutral'
        
    return jsonify({
        'sentiment': sentiment,
        'score': polarity
    })

if __name__ == '__main__':
    app.run(debug=True)