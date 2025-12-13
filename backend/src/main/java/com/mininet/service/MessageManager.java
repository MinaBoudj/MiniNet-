package com.mininet.service;

import com.mininet.dto.SendMessageRequest;
import com.mininet.entity.Message;
import com.mininet.repository.MessageRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
@Service
public class MessageManager {

    @Autowired MessageRepository messageRepo;

    public List<Message> getMessages(Long convId) {
        return messageRepo.findByConversationIdOrderByCreatedAtAsc(convId);
    }

    public void send(SendMessageRequest req) {
        Message m = new Message();
        m.setConversationId(req.conversationId);
        m.setSenderId(req.senderId);
        m.setReceiverId(req.receiverId);
        m.setContent(req.content);
        messageRepo.save(m);
    }
}
