from flask import Flask, request, jsonify
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.naive_bayes import MultinomialNB

app = Flask(__name__)

# Training data
texts = [
    "payment failed", "refund issue",
    "app not working", "login error",
    "how to use product"
]

labels = [
    "Billing", "Billing",
    "Technical", "Technical",
    "General"
]

vectorizer = TfidfVectorizer()
X = vectorizer.fit_transform(texts)

model = MultinomialNB()
model.fit(X, labels)

@app.route('/classify', methods=['POST'])
def classify():
    data = request.json
    text = data['text']

    X_test = vectorizer.transform([text])
    prediction = model.predict(X_test)[0]

    return jsonify({"category": prediction})

if __name__ == '__main__':
    app.run(port=5000)