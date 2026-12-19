def emit_metrics(name, value, tags=None):
    """Emit a metric event for the report dashboard."""
    return{"name": name, "value": value, "tags": tags}
