// Composant: FollowerManager
package com.mininet.service;

import com.mininet.entity.Follower;
import com.mininet.repository.FollowerRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class FollowerManager {

    @Autowired
    private FollowerRepository followerRepository;

    // Port: receive_addFollower
    public void receiveAddFollower(Long userId, Long followerIdToAdd) {
        if (followerRepository.existsByUserIdAndFollowerId(userId, followerIdToAdd)) {
            throw new IllegalArgumentException("Already following this user");
        }
        queryAddFollower(userId, followerIdToAdd);
    }

    // Port: send_queryAddFollower (calls DataBase)
    private void queryAddFollower(Long userId, Long followerId) {
        Follower follower = new Follower();
        follower.setUserId(userId);
        follower.setFollowerId(followerId);
        followerRepository.save(follower);
    }

    // Port: receive_listFollowers
    public List<Long> receiveListFollowers(Long userId) {
        return queryListFollower(userId);
    }

    // Port: send_queryListFollower (calls DataBase)
    private List<Long> queryListFollower(Long userId) {
        return followerRepository.findByUserId(userId)
                .stream()
                .map(Follower::getFollowerId)
                .collect(Collectors.toList());
    }

    // Port: receive_removeFollower
    public void receiveRemoveFollower(Long userId, Long followerIdToRemove) {
        followerRepository.findByUserIdAndFollowerId(userId, followerIdToRemove)
                .ifPresent(followerRepository::delete);
    }
}