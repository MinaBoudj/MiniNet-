package com.mininet.service;

import com.mininet.dto.ConversationDTO;
import com.mininet.entity.Conversation;
import com.mininet.repository.ConversationRepository;
import com.mininet.repository.MessageRepository;
import com.mininet.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ConversationManager {
    @Autowired
    ConversationRepository conversationRepo;
    @Autowired
    MessageRepository messageRepo;
    @Autowired
    UserRepository userRepo;

    public List<ConversationDTO> getUserConversations(Long userId) {
        return conversationRepo.findByUser(userId).stream().map(c -> {
            Long otherId = c.getUser1Id().equals(userId) ? c.getUser2Id() : c.getUser1Id();

            ConversationDTO dto = new ConversationDTO();
            dto.id = c.getId();
            dto.otherUserId = otherId;
            dto.otherUsername = userRepo.findById(otherId).map(u -> u.getUsername()).orElse("Utilisateur");

            messageRepo.findByConversationIdOrderByCreatedAtAsc(c.getId())
                    .stream().reduce((a, b) -> b)
                    .ifPresent(m -> dto.lastMessage = m.getContent());

            return dto;
        }).toList();
    }

    public Conversation getOrCreate(Long u1, Long u2) {
        return conversationRepo.findBetweenUsers(u1, u2)
                .orElseGet(() -> {
                    Conversation c = new Conversation();
                    c.setUser1Id(u1);
                    c.setUser2Id(u2);
                    return conversationRepo.save(c);
                });
    }
}
