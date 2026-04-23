from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional
import random
from datetime import datetime

app = FastAPI(title="GridOptima API", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class Node(BaseModel):
    id: int
    name: str
    production: float
    consumption: float
    battery: float
    type: str

class EnergyTransfer(BaseModel):
    from_node: str
    to_node: str
    amount: float
    timestamp: str
    efficiency: float

class GridState(BaseModel):
    total_production: float
    total_consumption: float
    net_balance: float
    avg_battery: float
    active_transfers: int

@app.get("/")
async def root():
    return {"message": "GridOptima API - Microgrid Energy Sharing", "version": "1.0.0"}

@app.get("/health")
async def health():
    return {"status": "healthy"}

@app.get("/api/nodes", response_model=List[Node])
async def get_nodes():
    nodes = [
        {"id": 1, "name": "House A", "production": 5.2, "consumption": 3.8, "battery": 75, "type": "producer"},
        {"id": 2, "name": "House B", "production": 2.1, "consumption": 4.5, "battery": 45, "type": "consumer"},
        {"id": 3, "name": "House C", "production": 6.8, "consumption": 2.9, "battery": 90, "type": "producer"},
        {"id": 4, "name": "House D", "production": 1.5, "consumption": 5.2, "battery": 30, "type": "consumer"},
        {"id": 5, "name": "Factory X", "production": 0, "consumption": 12.0, "battery": 60, "type": "consumer"},
    ]
    return nodes

@app.get("/api/grid-state", response_model=GridState)
async def get_grid_state():
    nodes = await get_nodes()
    total_production = sum(n["production"] for n in nodes)
    total_consumption = sum(n["consumption"] for n in nodes)
    avg_battery = sum(n["battery"] for n in nodes) / len(nodes)
    
    return GridState(
        total_production=total_production,
        total_consumption=total_consumption,
        net_balance=total_production - total_consumption,
        avg_battery=avg_battery,
        active_transfers=random.randint(0, 5)
    )

@app.get("/api/transfers", response_model=List[EnergyTransfer])
async def get_transfers():
    transfers = []
    for i in range(random.randint(3, 8)):
        transfers.append(EnergyTransfer(
            from_node=f"House {chr(65 + i)}",
            to_node=f"House {chr(66 + i)}",
            amount=round(random.uniform(0.5, 3.0), 2),
            timestamp=datetime.now().isoformat(),
            efficiency=round(random.uniform(0.85, 0.98), 2)
        ))
    return transfers

@app.post("/api/optimize-grid")
async def optimize_grid():
    return {
        "optimization_score": random.uniform(0.75, 0.95),
        "recommended_transfers": [
            {"from": "House C", "to": "Factory X", "amount": 2.5},
            {"from": "House A", "to": "House D", "amount": 1.2}
        ],
        "estimated_savings": round(random.uniform(10, 25), 2),
        "co2_reduction": round(random.uniform(5, 15), 2)
    }

@app.post("/api/simulate")
async def simulate_grid(duration_minutes: int = 60):
    return {
        "simulation_id": random.randint(1000, 9999),
        "duration": duration_minutes,
        "status": "running",
        "projected_efficiency": round(random.uniform(0.80, 0.95), 2)
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
