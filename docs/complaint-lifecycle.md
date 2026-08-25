# Complaint Lifecycle & Status Transition Matrix

```
[ REGISTERED ] ──(Auto GIS)──> [ FORWARDED ] ──(Head Assign)──> [ ASSIGNED ]
                                                                      │
[ UNDER_VERIFICATION ] <──(Head Approve)── [ COMPLETION_SUBMITTED ] <──(Officer Proof)── [ IN_PROGRESS ]
       │                                            │ (Head Return)
       ├──────(Citizen Verify: YES)──────> [ RESOLVED ]
       │
       └──────(Citizen Verify: NO)───────> [ REOPENED ] ──(Reassign)──> [ IN_PROGRESS ]
```
