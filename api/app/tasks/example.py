import structlog

from app.tasks.celery_app import celery_app

logger = structlog.get_logger()


@celery_app.task(bind=True, name="example_task")
def example_task(self, message: str) -> dict:
    logger.info("example_task_started", message=message, task_id=self.request.id)
    result = f"Processed: {message}"
    logger.info("example_task_completed", result=result, task_id=self.request.id)
    return {"status": "success", "result": result}
