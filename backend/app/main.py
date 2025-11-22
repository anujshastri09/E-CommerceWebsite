from fastapi import FastAPI, Depends, HTTPException
from sqlmodel import Session
from .database import create_db_and_tables, get_session
from .models import User, Product
from .schemas import UserCreate, ProductCreate
from .auth import hash_password, verify_password, create_access_token
import uvicorn

app = FastAPI()

@app.on_event("startup")
def on_startup():
    create_db_and_tables()

@app.post("/register")
def register(user: UserCreate, session: Session = Depends(get_session)):
    from .crud import create_user, get_user_by_email
    db_user = get_user_by_email(session, user.email)
    if db_user:
        raise HTTPException(400, "Email already registered")

    hashed = hash_password(user.password)
    new_user = User(username=user.username, email=user.email, password=hashed)
    return create_user(session, new_user)

@app.post("/login")
def login(email: str, password: str, session: Session = Depends(get_session)):
    from .crud import get_user_by_email
    user = get_user_by_email(session, email)
    if not user or not verify_password(password, user.password):
        raise HTTPException(400, "Invalid credentials")

    token = create_access_token({"email": email})
    return {"access_token": token}

@app.post("/product")
def add_product(product: ProductCreate, session: Session = Depends(get_session)):
    from .crud import create_product
    new_product = Product(**product.dict())
    return create_product(session, new_product)

@app.get("/products")
def list_products(session: Session = Depends(get_session)):
    from .crud import get_all_products
    return get_all_products(session)

if __name__ == "__main__":
    uvicorn.run("app.main:app", reload=True)
