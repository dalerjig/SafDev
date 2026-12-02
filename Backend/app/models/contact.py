from sqlalchemy import CheckConstraint, ForeignKey, UniqueConstraint
from sqlalchemy.orm import Mapped, mapped_column

from app.models.base import Base
from app.models.user import User


class Contact(Base):
    __tablename__ = "contacts"

    id: Mapped[int] = mapped_column(primary_key=True)
    owner_id: Mapped[int] = mapped_column(ForeignKey(User.id))
    contact_id: Mapped[int] = mapped_column(ForeignKey(User.id))

    # Неизменяеммый кортеж/массив
    __table_args__ = (
        # Prevent duplicate contacts for the same owner.
        UniqueConstraint("owner_id", "contact_id", name="uq_contacts_owner_contact"),
        # Prevent adding yourself as a contact.
        CheckConstraint("owner_id != contact_id", name="ck_contacts_not_self"),
    )
