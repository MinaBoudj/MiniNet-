//Composant: Post Manager
package com.mininet.service;

import com.mininet.dto.CreatePostRequest;
import com.mininet.dto.PostDTO;
import com.mininet.entity.Post;
import com.mininet.repository.PostRepository;
import com.mininet.repository.FollowerRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class PostManager {

    @Autowired
    private PostRepository postRepository;

    @Autowired
    private FollowerRepository followerRepository;

    // Port: receive_createPost
    public PostDTO receiveCreatePost(Long userId, CreatePostRequest request) {
        return queryCreatePost(userId, request);
    }

    // Port: send_queryCreatePost (calls DataBase)
    private PostDTO queryCreatePost(Long userId, CreatePostRequest request) {
        Post post = new Post();
        post.setUserId(userId);
        post.setContent(request.getContent());
        post.setImageUrl(request.getImageUrl());
        post.setLinkUrl(request.getLinkUrl());
        Post savedPost = postRepository.save(post);
        return convertToDTO(savedPost);
    }

    // Port: receive_getFollowersPosts
    public List<PostDTO> receiveGetFollowersPosts(Long userId) {

        List<Long> followerIds = getFollowersList(userId);
        // sécurité : éviter les doublons
        if (!followerIds.contains(userId)) {
            followerIds.add(userId);
        }
        return postRepository.findByUserIdsOrderByCreatedAtDesc(followerIds)
                .stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }

    // Port: send_getFollowersList (calls Follower Manager via RPC)
    private List<Long> getFollowersList(Long userId) {
        return followerRepository.findByUserId(userId)
                .stream()
                .map(f -> f.getFollowerId())
                .collect(Collectors.toList());
    }

    private PostDTO convertToDTO(Post post) {
        return new PostDTO(post.getId(), post.getUserId(), post.getContent(),
                post.getImageUrl(), post.getLinkUrl(), post.getCreatedAt());
    }
}