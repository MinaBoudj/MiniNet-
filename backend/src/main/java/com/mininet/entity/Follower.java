package com.mininet.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "followers", uniqueConstraints = {
        @UniqueConstraint(columnNames = {"user_id", "follower_id"})
})
public class Follower {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "user_id", nullable = false)
    private Long userId;

    @Column(name = "follower_id", nullable = false)
    private Long followerId;

    @Column(name = "created_at")
    private Long createdAt = System.currentTimeMillis();

    // Constructors
    public Follower() {}

    public Follower(Long id, Long userId, Long followerId, Long createdAt) {
        this.id = id;
        this.userId = userId;
        this.followerId = followerId;
        this.createdAt = createdAt;
    }

    // Getters and Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public Long getUserId() { return userId; }
    public void setUserId(Long userId) { this.userId = userId; }

    public Long getFollowerId() { return followerId; }
    public void setFollowerId(Long followerId) { this.followerId = followerId; }

    public Long getCreatedAt() { return createdAt; }
    public void setCreatedAt(Long createdAt) { this.createdAt = createdAt; }
}
