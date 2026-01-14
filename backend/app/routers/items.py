from fastapi import APIRouter, HTTPException, status
from typing import List
from app.schemas import ItemCreate, ItemUpdate, ItemResponse
from app.services.database import db_service

router = APIRouter(prefix="/api/items", tags=["items"])


@router.post("/", response_model=ItemResponse, status_code=status.HTTP_201_CREATED)
async def create_item(item: ItemCreate):
    """새 항목 생성"""
    try:
        return await db_service.create_item(item)
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"항목 생성 중 오류 발생: {str(e)}")


@router.get("/", response_model=List[ItemResponse])
async def list_items(limit: int = 100):
    """항목 목록 조회"""
    try:
        return await db_service.list_items(limit=limit)
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"항목 목록 조회 중 오류 발생: {str(e)}")


@router.get("/{item_id}", response_model=ItemResponse)
async def get_item(item_id: str):
    """특정 항목 조회"""
    item = await db_service.get_item(item_id)
    if not item:
        raise HTTPException(status_code=404, detail="항목을 찾을 수 없습니다")
    return item


@router.put("/{item_id}", response_model=ItemResponse)
async def update_item(item_id: str, item_update: ItemUpdate):
    """항목 업데이트"""
    item = await db_service.update_item(item_id, item_update)
    if not item:
        raise HTTPException(status_code=404, detail="항목을 찾을 수 없습니다")
    return item


@router.delete("/{item_id}", status_code=status.HTTP_204_NO_CONTENT)
async def delete_item(item_id: str):
    """항목 삭제"""
    success = await db_service.delete_item(item_id)
    if not success:
        raise HTTPException(status_code=404, detail="항목을 찾을 수 없습니다")
    return None
