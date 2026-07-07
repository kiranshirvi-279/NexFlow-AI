from datetime import datetime

# Pre-populated agents list
agents_db = [
    {
        "id": "agt-901",
        "name": "Reply Agent",
        "status": "running",
        "currentTask": "Drafting escalations responses for ticket #9822",
        "lastRun": "16:26:45",
        "successRate": "98.8%",
        "completedToday": 142,
        "responseTime": "185ms"
    },
    {
        "id": "agt-902",
        "name": "Refund Agent",
        "status": "running",
        "currentTask": "Checking transaction logs on compliance replica-1",
        "lastRun": "16:27:01",
        "successRate": "97.5%",
        "completedToday": 89,
        "responseTime": "450ms"
    },
    {
        "id": "agt-903",
        "name": "Inventory Agent",
        "status": "idle",
        "currentTask": "None (Awaiting pipeline trigger)",
        "lastRun": "16:15:30",
        "successRate": "99.2%",
        "completedToday": 210,
        "responseTime": "310ms"
    },
    {
        "id": "agt-904",
        "name": "HR Agent",
        "status": "running",
        "currentTask": "Processing onboarding checklist for new hire",
        "lastRun": "16:05:12",
        "successRate": "95.4%",
        "completedToday": 35,
        "responseTime": "920ms"
    }
]

# Pre-populated pending approvals — realistic retail/e-commerce scenarios
approvals_db = [
    {
        "id": "app-301",
        "customer": "Sarah Mitchell",
        "request": "Refund Order #ORD-78421",
        "amount": "$149.99",
        "reason": "Customer received damaged wireless headphones, requesting full refund",
        "recommendation": "Approve — product damage confirmed by photo evidence",
        "confidence": "96.1%",
        "details": "Order: #ORD-78421\nProduct: Premium Wireless Headphones (SKU-3920)\nPurchased: 2026-07-02\nDamage: Left ear cup cracked during shipping.\nReturn label: Auto-generated via ReturnBot.\nRefund method: Original payment (Visa ****4218)."
    },
    {
        "id": "app-302",
        "customer": "James Chen",
        "request": "Refund Order #ORD-79010",
        "amount": "$329.00",
        "reason": "Customer claims item does not match product listing description",
        "recommendation": "Review — amount exceeds auto-refund threshold of $200",
        "confidence": "83.7%",
        "details": "Order: #ORD-79010\nProduct: Ergonomic Standing Desk (SKU-1150)\nPurchased: 2026-07-01\nClaim: Desk height range is 28–42 in, listing stated 24–48 in.\nReturn window: Within 30-day policy.\nRefund method: Store credit preferred."
    },
    {
        "id": "app-303",
        "customer": "Warehouse Ops Team",
        "request": "Emergency Restock PO-20260707",
        "amount": "$2,840.00",
        "reason": "SKU-2847 (Wireless Ergonomic Mouse) below safety stock — 47 backorders pending",
        "recommendation": "Approve — supplier has confirmed expedited 3-day delivery",
        "confidence": "98.2%",
        "details": "Supplier: TechParts Direct\nSKU: SKU-2847 (Wireless Ergonomic Mouse)\nCurrent stock: 3 units\nSafety stock threshold: 15 units\nBackorders: 47 pending\nPO Amount: $2,840.00 (200 units × $14.20)\nDelivery: Expedited 3-day shipping."
    }
]

# Pre-populated event history — realistic retail/e-commerce events
events_db = [
    {
        "id": "evt-801",
        "event_id": "evt-801",
        "event": "Customer received damaged wireless headphones and wants a full refund plus replacement",
        "description": "Customer received damaged wireless headphones and wants a full refund plus replacement",
        "event_type": "customer_complaint",
        "priority": "High",
        "status": "success",
        "date": "2026-07-07 15:30:12",
        "created_at": "2026-07-07T15:30:12.000Z",
        "timeSaved": "12.8m",
        "reasoning": "Customer complaint about damaged product requires both a professional reply (ReplyAgent) and refund processing (RefundAgent).",
        "workflow": {
            "agents": ["ReplyAgent", "RefundAgent"],
            "reasoning": "Customer complaint about damaged product requires both a professional reply (ReplyAgent) and refund processing (RefundAgent).",
            "tasks": [
                {"agent": "ReplyAgent", "task": "Generate a professional customer reply"},
                {"agent": "RefundAgent", "task": "Process customer refund"}
            ],
            "results": [
                {"agent": "ReplyAgent", "task": "Generate a professional customer reply", "output": "Dear Sarah, we sincerely apologize for the damaged headphones. Your refund of $149.99 has been initiated and a replacement is on its way.", "elapsed_ms": 1850},
                {"agent": "RefundAgent", "task": "Process customer refund", "output": "Refund of $149.99 approved for Order #ORD-78421. Processing time: 3-5 business days to Visa ****4218.", "elapsed_ms": 1620}
            ]
        }
    },
    {
        "id": "evt-802",
        "event_id": "evt-802",
        "event": "SKU-2847 (Wireless Ergonomic Mouse) has dropped below safety stock threshold of 15 units with 47 backorders pending",
        "description": "SKU-2847 (Wireless Ergonomic Mouse) has dropped below safety stock threshold of 15 units with 47 backorders pending",
        "event_type": "low_stock",
        "priority": "High",
        "status": "success",
        "date": "2026-07-07 14:45:22",
        "created_at": "2026-07-07T14:45:22.000Z",
        "timeSaved": "4.5m",
        "reasoning": "Low stock alert for a high-demand SKU requires InventoryAgent to trigger procurement and restock workflow.",
        "workflow": {
            "agents": ["InventoryAgent"],
            "reasoning": "Low stock alert for a high-demand SKU requires InventoryAgent to trigger procurement and restock workflow.",
            "tasks": [
                {"agent": "InventoryAgent", "task": "Notify inventory team and restock items"}
            ],
            "results": [
                {"agent": "InventoryAgent", "task": "Notify inventory team and restock items", "output": "Inventory Alert: SKU-2847 restocking initiated. PO created for 200 units from TechParts Direct. Estimated delivery: 3 business days.", "elapsed_ms": 340}
            ]
        }
    },
    {
        "id": "evt-803",
        "event_id": "evt-803",
        "event": "New hire: QA Engineer joining the platform team on July 14, needs workstation setup and system access",
        "description": "New hire: QA Engineer joining the platform team on July 14, needs workstation setup and system access",
        "event_type": "new_employee",
        "priority": "Medium",
        "status": "success",
        "date": "2026-07-07 13:15:08",
        "created_at": "2026-07-07T13:15:08.000Z",
        "timeSaved": "4.5m",
        "reasoning": "New employee onboarding requires HRAgent to set up workstation, accounts, and orientation schedule.",
        "workflow": {
            "agents": ["HRAgent"],
            "reasoning": "New employee onboarding requires HRAgent to set up workstation, accounts, and orientation schedule.",
            "tasks": [
                {"agent": "HRAgent", "task": "Start employee onboarding process"}
            ],
            "results": [
                {"agent": "HRAgent", "task": "Start employee onboarding process", "output": "HR onboarding initiated for QA Engineer. Laptop assigned, email account created, orientation scheduled for July 14.", "elapsed_ms": 280}
            ]
        }
    },
    {
        "id": "evt-804",
        "event_id": "evt-804",
        "event": "SKU-1023 (USB-C Hub Adapter) out of stock in warehouse B, 12 backorders pending from retail partners",
        "description": "SKU-1023 (USB-C Hub Adapter) out of stock in warehouse B, 12 backorders pending from retail partners",
        "event_type": "low_stock",
        "priority": "Medium",
        "status": "success",
        "date": "2026-07-07 11:40:33",
        "created_at": "2026-07-07T11:40:33.000Z",
        "timeSaved": "2.1m",
        "reasoning": "Inventory depletion for USB-C Hub Adapter requires InventoryAgent to coordinate warehouse transfer and supplier reorder.",
        "workflow": {
            "agents": ["InventoryAgent"],
            "reasoning": "Inventory depletion for USB-C Hub Adapter requires InventoryAgent to coordinate warehouse transfer and supplier reorder.",
            "tasks": [
                {"agent": "InventoryAgent", "task": "Notify inventory team and restock items"}
            ],
            "results": [
                {"agent": "InventoryAgent", "task": "Notify inventory team and restock items", "output": "Inventory Alert: SKU-1023 restocking initiated. Cross-dock transfer from Warehouse A (28 units available). Supplier PO created for 100 units.", "elapsed_ms": 310}
            ]
        }
    }
]
