from fastapi import FastAPI, HTTPException
import requests
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()

# Allow the frontend (opened from a file or localhost) to call this API
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def root():
    return {"message": "Quote Generator API is running!"}

@app.get("/quote")
def get_quote():
    try:
        response = requests.get(
            "https://api.quotable.io/random",
            timeout=5,          
            verify=False       
        )
        response.raise_for_status()  
    except requests.exceptions.RequestException as e:
        raise HTTPException(status_code=503, detail=f"External API error: {str(e)}")

    data = response.json()
    return {
        "quote":  data["content"],
        "author": data["author"],
    }
