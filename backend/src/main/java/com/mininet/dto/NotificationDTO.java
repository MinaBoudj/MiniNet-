package com.mininet.dto;

public class NotificationDTO {
    private Long id;
    private Long userId;
    private String type;
    private String message;
    private Boolean readStatus;
    private Long createdAt;

    public NotificationDTO() {}

    public NotificationDTO(Long id, Long userId, String type, String message, Boolean readStatus, Long createdAt) {
        this.id = id;
        this.userId = userId;
        this.type = type;
        this.message = message;
        this.readStatus = readStatus;
        this.createdAt = createdAt;
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public Long getUserId() { return userId; }
    public void setUserId(Long userId) { this.userId = userId; }

    public String getType() { return type; }
    public void setType(String type) { this.type = type; }

    public String getMessage() { return message; }
    public void setMessage(String message) { this.message = message; }

    public Boolean getReadStatus() { return readStatus; }
    public void setReadStatus(Boolean readStatus) { this.readStatus = readStatus; }

    public Long getCreatedAt() { return createdAt; }
    public void setCreatedAt(Long createdAt) { this.createdAt = createdAt; }
}