package com.mininet.controller;

import com.mininet.dto.ConversationDTO;
import com.mininet.entity.Conversation;
import com.mininet.service.ConversationManager;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/conversations")
@CrossOrigin("*")
public class ConversationController {

    @Autowired ConversationManager service;

    @GetMapping("/{userId}")
    public List<ConversationDTO> list(@PathVariable Long userId) {
        return service.getUserConversations(userId);
    }

    @PostMapping("/start/{u1}/{u2}")
    public Conversation start(@PathVariable Long u1, @PathVariable Long u2) {
        return service.getOrCreate(u1, u2);
    }
}
