from sqlmodel import SQLModel
from typing import Optional

class UserCreate(SQLModel):
    username: str
    email: str
    password: str

class UserRead(SQLModel):
    id: int
    username: str
    email: str

class ProductCreate(SQLModel):
    title: str
    description: str
    price: float
    image: str

class ProductRead(SQLModel):
    id: int
    title: str
    description: str
    price: float
    image: str
