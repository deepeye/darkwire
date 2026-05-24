from pydantic import BaseModel

from app.utils.pagination import PaginationParams, compute_pages

__all__ = ["PaginationParams", "PaginatedData"]


class PaginatedData(BaseModel):
    items: list
    total: int
    page: int
    page_size: int
    pages: int

    @classmethod
    def create(cls, items: list, total: int, page: int, page_size: int) -> "PaginatedData":
        return cls(
            items=items,
            total=total,
            page=page,
            page_size=page_size,
            pages=compute_pages(total, page_size),
        )
