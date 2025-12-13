package com.mininet.controller;

import com.mininet.service.FollowerManager;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/followers")
@CrossOrigin(origins = "*")
public class FollowerController {

    @Autowired
    private FollowerManager followerManager;

    // Port: send_addFollower
    @PostMapping("/add/{userId}/{followerIdToAdd}")
    public ResponseEntity<Void> addFollower(
            @PathVariable Long userId,
            @PathVariable Long followerIdToAdd) {

        try {
            followerManager.receiveAddFollower(userId, followerIdToAdd);
            return ResponseEntity.noContent().build(); // 204
        } catch (IllegalArgumentException e) {
            return ResponseEntity.status(409).build(); // ⬅️ PAS DE BODY
        }
    }

    // Port: send_listFollowers
    @GetMapping("/followers/{userId}")
    public ResponseEntity<List<Long>> listFollowers(@PathVariable Long userId) {
        return ResponseEntity.ok(followerManager.receiveListFollowers(userId));
    }

    @GetMapping("/following/{userId}")
    public ResponseEntity<List<Long>> listFollowing(@PathVariable Long userId) {
        return ResponseEntity.ok(followerManager.receiveListFollowing(userId));
    }
}