#conda activate tf
from fastapi import FastAPI,UploadFile, File

import uvicorn
import tensorflow as tf
from PIL  import Image
from io import BytesIO
import numpy as np
from fastapi.middleware.cors import CORSMiddleware

app=FastAPI()

origins=[
    "http://localhost:5173",
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

model = tf.keras.models.load_model("D:\\D\\potatoeend2end\\models\\potato_classifier_v1.h5")
class_name =["Early Blight","Late Blight","Healthy"]



def read_image_file(file) -> np.ndarray:
    image = Image.open(BytesIO(file))
    
    # Convert to RGB to handle PNG with transparency
    if image.mode != 'RGB':
        image = image.convert('RGB')
    
    image = np.array(image)
    image = tf.image.resize(image, (256, 256))
    

    
    image = np.expand_dims(image, axis=0)  # (1, 256, 256, 3)
    return image

@app.get("/")
async def root():
    return {"message": "Hello, World!"}

@app.post("/predict")
async def predict(file: UploadFile = File(...)):
    contents=await file.read() 
    image = read_image_file(contents)
    
    predictions = model.predict(image)
    predicted_class = class_name[np.argmax(predictions[0])]
    confidence = f"{np.max(predictions[0]) * 100:.2f}%"



    
    return {
        "class": predicted_class,
        "confidence": confidence
    }

