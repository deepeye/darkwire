import math

from pydantic import BaseModel, Field


class PaginationParams(BaseModel):
    page: int = Field(default=1, ge=1)
    page_size: int = Field(default=20, ge=1, le=100)


def compute_offset(page: int, page_size: int) -> int:
    return (page - 1) * page_size


def compute_pages(total: int, page_size: int) -> int:
    return math.ceil(total / page_size) if total > 0 else 0
