package com.mininet.controller;

import com.mininet.dto.*;
import com.mininet.service.PostManager;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/posts")
@CrossOrigin(origins = "*")
public class PostController {

    @Autowired
    private PostManager postManager;

    // Port: send_createPost
    @PostMapping(
            value = "/create",
            consumes = MediaType.MULTIPART_FORM_DATA_VALUE
    )
    public ResponseEntity<?> createPostWithImage(
            @RequestParam Long userId,
            @RequestParam String content,
            @RequestPart(required = false) MultipartFile image
    ) throws IOException {

        String imageUrl = null;

        if (image != null && !image.isEmpty()) {
            String filename = UUID.randomUUID() + "_" + image.getOriginalFilename();
            Path uploadPath = Paths.get("uploads");

            if (!Files.exists(uploadPath)) {
                Files.createDirectories(uploadPath);
            }

            Path filePath = uploadPath.resolve(filename);
            Files.copy(image.getInputStream(), filePath);

            imageUrl = "http://localhost:8080/uploads/" + filename;
        }

        postManager.receive_createPost(userId, content, imageUrl);
        return ResponseEntity.status(201).build();
    }

    // Port: send_getFollowersPosts (display_feed)
    @GetMapping("/followers/{userId}")
    public ResponseEntity<List<PostDTO>> getFeed(@PathVariable Long userId) {
        List<PostDTO> posts = postManager.receive_getFollowersPosts(userId);
        return ResponseEntity.ok(posts);
    }
}