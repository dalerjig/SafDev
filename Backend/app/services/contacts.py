from sqlalchemy import select
from sqlalchemy.exc import IntegrityError, SQLAlchemyError
from sqlalchemy.orm import Session

from app.models.contact import Contact
from app.models.user import User
from app.services.users import get_user_by_public_id


class SelfContactError(Exception):
    pass


class ContactAlreadyExistsError(Exception):
    pass


class ContactNotFoundError(Exception):
    pass


def add_contact(session: Session, owner_id: int, public_id: int) -> User:
    target_user = get_user_by_public_id(session, public_id)

    if target_user.id == owner_id:
        raise SelfContactError

    contact_link = Contact(
        owner_id=owner_id,
        contact_id=target_user.id,
    )

    try:
        session.add(contact_link)
        session.commit()

    except IntegrityError as exc:
        session.rollback()

        if (
            exc.orig.sqlstate == "23505"
            and exc.orig.diag.constraint_name == "uq_contacts_owner_contact"
        ):
            raise ContactAlreadyExistsError from exc
        raise

    except SQLAlchemyError:
        session.rollback()
        raise

    return target_user


def get_contacts(session: Session, owner_id: int) -> list[User]:
    query = (
        select(User)
        .join(Contact, Contact.contact_id == User.id)
        .where(Contact.owner_id == owner_id)
        .order_by(User.display_name, User.public_id)
    )

    return list(session.scalars(query))


def delete_contact(session: Session, owner_id: int, public_id: int) -> None:
    contact_link = session.scalar(
        select(Contact)
        .join(User, Contact.contact_id == User.id)
        .where(
            Contact.owner_id == owner_id,
            User.public_id == public_id,
        )
    )

    if contact_link is None:
        raise ContactNotFoundError

    try:
        session.delete(contact_link)
        session.commit()
    except SQLAlchemyError:
        session.rollback()
        raise
