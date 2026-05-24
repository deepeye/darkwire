from app.core.responses import error, success


def test_success_response():
    result = success(data={"key": "value"}, message="ok", request_id="req-1")
    assert result["code"] == 0
    assert result["message"] == "ok"
    assert result["data"] == {"key": "value"}
    assert result["request_id"] == "req-1"


def test_success_response_defaults():
    result = success()
    assert result["code"] == 0
    assert result["message"] == "success"
    assert result["data"] is None


def test_error_response():
    result = error(code=40400, message="Not found", request_id="req-2")
    assert result["code"] == 40400
    assert result["message"] == "Not found"
    assert result["data"] is None


def test_error_response_with_detail():
    result = error(code=42200, message="Validation error", detail="field required", request_id="req-3")
    assert result["data"] == {"detail": "field required"}
