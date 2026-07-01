from flask import Blueprint, jsonify, send_file
import io
# Mock behavior for testing pdfs
# from reportlab.pdfgen import canvas

reports_bp = Blueprint('reports', __name__)

@reports_bp.route('/history', methods=['GET'])
def history():
    from ..models.db import predictions_collection
    
    if predictions_collection is None:
         # Return mock list
         return jsonify([
              {"disease": "Acne", "confidence_score": "89.50%", "date": "2026-05-24"},
              {"disease": "Ringworm", "confidence_score": "95.21%", "date": "2026-05-20"}
         ]), 200
         
    results = predictions_collection.find().sort("timestamp", -1).limit(20)
    data = []
    for r in results:
         data.append({
              "disease": r.get("predicted_class"),
              "confidence_score": f"{r.get('confidence', 0):.2f}%",
              "date": r.get("timestamp").strftime("%Y-%m-%d %H:%M")
         })
    return jsonify(data), 200

@reports_bp.route('/pdf/<disease>', methods=['GET'])
def generate_pdf(disease):
    # Dummy mock PDF generation
    try:
        from reportlab.pdfgen import canvas
        buffer = io.BytesIO()
        p = canvas.Canvas(buffer)
        p.drawString(100, 750, f"Skin Disease Identification Report")
        p.drawString(100, 700, f"Detected Condition: {disease}")
        p.drawString(100, 680, f"Please consult a doctor for further analysis limit.")
        p.showPage()
        p.save()
        buffer.seek(0)
        return send_file(buffer, as_attachment=True, download_name=f'report_{disease}.pdf', mimetype='application/pdf')
    except Exception as e:
        return jsonify({"error": "reportlab not installed, unable to generate pdf", "details": str(e)}), 500
