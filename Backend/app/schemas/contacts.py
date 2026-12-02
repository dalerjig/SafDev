from pydantic import BaseModel, ConfigDict, Field


class AddContactRequest(BaseModel):
    public_id: int = Field(ge=100000, le=999999)

    # Запрет неизвестных полей
    model_config = ConfigDict(extra="forbid")
