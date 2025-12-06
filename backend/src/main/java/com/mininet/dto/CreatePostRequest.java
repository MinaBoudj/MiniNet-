package com.mininet.dto;

public class CreatePostRequest {
    private String content;
    private String imageUrl;
    private String linkUrl;

    public CreatePostRequest() {}

    public CreatePostRequest(String content, String imageUrl, String linkUrl) {
        this.content = content;
        this.imageUrl = imageUrl;
        this.linkUrl = linkUrl;
    }

    public String getContent() { return content; }
    public void setContent(String content) { this.content = content; }

    public String getImageUrl() { return imageUrl; }
    public void setImageUrl(String imageUrl) { this.imageUrl = imageUrl; }

    public String getLinkUrl() { return linkUrl; }
    public void setLinkUrl(String linkUrl) { this.linkUrl = linkUrl; }
}