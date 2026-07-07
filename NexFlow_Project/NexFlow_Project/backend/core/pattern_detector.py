"""
Pattern Detector — frequency-based rule engine over events_db.

Scans recent events for recurring patterns (e.g., 3+ low_stock events
with similar descriptions within N minutes) and flags them as proactive
alerts for the dashboard.
"""

import logging
from datetime import datetime, timedelta
from collections import defaultdict

from database.memory_db import events_db

logger = logging.getLogger("NexFlow")

# Configuration
MIN_OCCURRENCES = 3          # Minimum events to trigger an alert
WINDOW_MINUTES = 60 * 24     # Look-back window (24 hours for demo purposes)


class PatternDetector:

    @staticmethod
    def detect_patterns() -> list:
        """
        Scan events_db for recurring patterns and return a list of
        proactive alert dicts.

        Returns
        -------
        list[dict]
            Each alert has: type, title, description, severity, event_count, event_type
        """
        alerts = []
        now = datetime.now()
        cutoff = now - timedelta(minutes=WINDOW_MINUTES)

        # Group recent events by event_type
        type_buckets: dict[str, list] = defaultdict(list)

        for event in events_db:
            # Parse the event timestamp
            try:
                if "created_at" in event and event["created_at"]:
                    ts_str = event["created_at"]
                    # Handle both ISO format with Z and without
                    ts_str = ts_str.replace("Z", "+00:00")
                    event_time = datetime.fromisoformat(ts_str.replace("+00:00", ""))
                elif "date" in event and event["date"]:
                    event_time = datetime.strptime(event["date"], "%Y-%m-%d %H:%M:%S")
                else:
                    continue
            except (ValueError, TypeError):
                continue

            if event_time >= cutoff:
                type_buckets[event.get("event_type", "unknown")].append(event)

        # Check each bucket for patterns
        pattern_rules = {
            "low_stock": {
                "title": "Recurring Supplier Issue",
                "description": "Multiple low-stock alerts detected — possible supplier delivery delay or demand spike.",
                "severity": "high",
            },
            "customer_complaint": {
                "title": "Complaint Surge Detected",
                "description": "Elevated customer complaint volume — potential product quality or fulfillment issue.",
                "severity": "medium",
            },
            "new_employee": {
                "title": "Onboarding Wave",
                "description": "Multiple new employee events — consider batch orientation scheduling.",
                "severity": "low",
            },
        }

        for event_type, events in type_buckets.items():
            if len(events) >= MIN_OCCURRENCES:
                rule = pattern_rules.get(event_type, {
                    "title": f"Recurring {event_type} Pattern",
                    "description": f"{len(events)} events of type '{event_type}' detected in the last {WINDOW_MINUTES} minutes.",
                    "severity": "medium",
                })

                alerts.append({
                    "type": "proactive_alert",
                    "title": rule["title"],
                    "description": rule["description"],
                    "severity": rule["severity"],
                    "event_count": len(events),
                    "event_type": event_type,
                })

                logger.info(
                    "[PatternDetector] Alert: %s (%d events of type '%s')",
                    rule["title"], len(events), event_type,
                )

        return alerts
