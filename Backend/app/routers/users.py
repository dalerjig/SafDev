from typing import Annotated

from fastapi import APIRouter, Depends, HTTPException, Path
from sqlalchemy.orm import Session

from app.db import get_db
from app.dependencies.auth import get_current_user, require_trusted_origin
from app.schemas.user import UserResponse
from app.services.users import UserNotFoundError, get_user_by_public_id

router = APIRouter(
    prefix="/users",
    tags=["users"],
    dependencies=[Depends(require_trusted_origin)],
)


@router.get(
    "/{public_id}",
    response_model=UserResponse,
    dependencies=[Depends(get_current_user)],
)
def find_user(
    public_id: Annotated[int, Path(ge=100000, le=999999)],
    session: Annotated[Session, Depends(get_db)],
):
    try:
        return get_user_by_public_id(session, public_id)
    except UserNotFoundError as exc:
        raise HTTPException(
            status_code=404,
            detail="Пользователь не найден",
        ) from exc
