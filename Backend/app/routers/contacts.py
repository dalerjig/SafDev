from typing import Annotated

from fastapi import APIRouter, Depends, HTTPException, Path, Response
from sqlalchemy.orm import Session

from app.db import get_db
from app.dependencies.auth import get_current_user, require_trusted_origin
from app.models.user import User
from app.schemas.contacts import AddContactRequest
from app.schemas.user import UserResponse
from app.services.contacts import (
    ContactAlreadyExistsError,
    ContactNotFoundError,
    SelfContactError,
    add_contact,
    delete_contact,
    get_contacts,
)
from app.services.users import UserNotFoundError

router = APIRouter(
    prefix="/contacts",
    tags=["contacts"],
    dependencies=[Depends(require_trusted_origin)],
)


@router.post(
    "",
    status_code=201,
    response_model=UserResponse,
)
def create_contact(
    data: AddContactRequest,
    session: Annotated[Session, Depends(get_db)],
    current_user: Annotated[User, Depends(get_current_user)],
):
    try:
        return add_contact(session, current_user.id, data.public_id)
    except UserNotFoundError as exc:
        raise HTTPException(
            status_code=404,
            detail="Пользователь не найден",
        ) from exc
    except SelfContactError as exc:
        raise HTTPException(
            status_code=400,
            detail="Нельзя добавить самого себя в контакты",
        ) from exc
    except ContactAlreadyExistsError as exc:
        raise HTTPException(
            status_code=409,
            detail="Пользователь уже в контактах",
        ) from exc


@router.get(
    "",
    response_model=list[UserResponse],
)
def list_contacts(
    session: Annotated[Session, Depends(get_db)],
    current_user: Annotated[User, Depends(get_current_user)],
):
    return get_contacts(session, current_user.id)


@router.delete("/{public_id}", status_code=204)
def remove_contact(
    public_id: Annotated[int, Path(ge=100000, le=999999)],
    session: Annotated[Session, Depends(get_db)],
    current_user: Annotated[User, Depends(get_current_user)],
):
    try:
        delete_contact(session, current_user.id, public_id)
    except ContactNotFoundError as exc:
        raise HTTPException(
            status_code=404,
            detail="Контакт не найден",
        ) from exc

    return Response(status_code=204)
