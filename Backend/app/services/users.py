from sqlalchemy import select
from sqlalchemy.orm import Session

from app.models.user import User


class UserNotFoundError(Exception):
    pass


def get_user_by_public_id(session: Session, public_id: int) -> User:
    user = session.scalar(select(User).where(User.public_id == public_id))
    if user is None:
        raise UserNotFoundError
    return user
