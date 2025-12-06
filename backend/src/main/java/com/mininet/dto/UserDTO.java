package com.mininet.dto;

public class UserDTO {
    private Long id;
    private String email;
    private String username;
    private String bio;
    private Long createdAt;

    public UserDTO() {}

    public UserDTO(Long id, String email, String username, String bio, Long createdAt) {
        this.id = id;
        this.email = email;
        this.username = username;
        this.bio = bio;
        this.createdAt = createdAt;
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }

    public String getUsername() { return username; }
    public void setUsername(String username) { this.username = username; }

    public String getBio() { return bio; }
    public void setBio(String bio) { this.bio = bio; }

    public Long getCreatedAt() { return createdAt; }
    public void setCreatedAt(Long createdAt) { this.createdAt = createdAt; }
}