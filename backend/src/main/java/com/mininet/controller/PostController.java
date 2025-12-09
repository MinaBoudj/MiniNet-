package com.mininet.controller;

import com.mininet.dto.*;
import com.mininet.service.PostManager;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/posts")
@CrossOrigin(origins = "*")
public class PostController {

    @Autowired
    private PostManager postManager;

    // Port: send_createPost
    @PostMapping("/create")
    public ResponseEntity<?> createPost(
            @RequestParam Long userId,
            @RequestBody CreatePostRequest request) {
        PostDTO post = postManager.receiveCreatePost(userId, request);
        return ResponseEntity.status(201).body(post);
    }

    // Port: send_getFollowersPosts (display_feed)
    @GetMapping("/followers/{userId}")
    public ResponseEntity<List<PostDTO>> getFeed(@PathVariable Long userId) {
        List<PostDTO> posts = postManager.receiveGetFollowersPosts(userId);
        return ResponseEntity.ok(posts);
    }
}