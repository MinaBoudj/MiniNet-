package com.mininet.repository;

import com.mininet.entity.Follower;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;
import java.util.Optional;

@Repository
public interface FollowerRepository extends JpaRepository<Follower, Long> {
    List<Follower> findByUserId(Long userId);
    List<Follower> findByFollowerId(Long followerId);
    Optional<Follower> findByUserIdAndFollowerId(Long userId, Long followerId);
    boolean existsByUserIdAndFollowerId(Long userId, Long followerId);
}