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
    public ResponseEntity<?> addFollower(@PathVariable Long userId,
                                         @PathVariable Long followerIdToAdd) {
        try {
            followerManager.receiveAddFollower(userId, followerIdToAdd);
            return ResponseEntity.ok("Follower added successfully");
        } catch (IllegalArgumentException e) {
            return ResponseEntity.status(400).body(e.getMessage());
        }
    }

    // Port: send_listFollowers (display_followers_list)
    @GetMapping("/list/{userId}")
    public ResponseEntity<List<Long>> listFollowers(@PathVariable Long userId) {
        List<Long> followers = followerManager.receiveListFollowers(userId);
        return ResponseEntity.ok(followers);
    }

    // Port: send_removeFollower
    @DeleteMapping("/remove/{userId}/{followerIdToRemove}")
    public ResponseEntity<?> removeFollower(@PathVariable Long userId,
                                            @PathVariable Long followerIdToRemove) {
        followerManager.receiveRemoveFollower(userId, followerIdToRemove);
        return ResponseEntity.ok("Follower removed successfully");
    }
}