//Composant: Post Manager
package com.mininet.service;

import com.mininet.dto.PostDTO;
import com.mininet.entity.Post;
import com.mininet.repository.PostRepository;
import com.mininet.repository.FollowerRepository;
import com.mininet.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class PostManager {

    @Autowired private PostRepository postRepository;

    @Autowired private FollowerRepository followerRepository;
    
    @Autowired private UserRepository userRepository;

    // Port: receive_createPost
    public void receive_createPost(Long userId, String content, String imageUrl) {
        send_savePost(userId, content, imageUrl);
    }

    // Port: receive_getFollowersPosts
    public List<PostDTO> receive_getFollowersPosts(Long userId) {

        List<Long> followerIds = send_getFollowersList(userId);
        // sécurité : éviter les doublons
        if (!followerIds.contains(userId)) {
            followerIds.add(userId);
        }
        return postRepository.findByUserIdsOrderByCreatedAtDesc(followerIds)
                .stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }

    // Port: send_getFollowersList
    private List<Long> send_getFollowersList(Long userId) {
        return followerRepository.findByUserId(userId)
                .stream()
                .map(f -> f.getFollowerId())
                .collect(Collectors.toList());
    }
    
    //Port send_savePost
    public void send_savePost(Long userId, String content, String imageUrl) {
        Post post = new Post();
        post.setUserId(userId);
        post.setContent(content);
        post.setImageUrl(imageUrl);
        post.setCreatedAt(System.currentTimeMillis());
        postRepository.save(post);
    }
    
    private PostDTO convertToDTO(Post post) {
        PostDTO dto = new PostDTO();
        dto.setId(post.getId());
        dto.setUserId(post.getUserId());
        dto.setContent(post.getContent());
        dto.setCreatedAt(post.getCreatedAt());
        dto.setImageUrl(post.getImageUrl());

        userRepository.findById(post.getUserId())
                .ifPresent(u -> dto.setUsername(u.getUsername()));

        return dto;
    }
}