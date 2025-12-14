package com.mininet.service;

import com.mininet.dto.SendMessageRequest;
import com.mininet.entity.Conversation;
import com.mininet.entity.Message;
import com.mininet.repository.ConversationRepository;
import com.mininet.repository.MessageRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
@Service
public class MessageManager {

    @Autowired MessageRepository messageRepo;
    @Autowired
    ConversationRepository conversationRepo;

    public List<Message> getMessages(Long convId) {
        return messageRepo.findByConversationIdOrderByCreatedAtAsc(convId);
    }

    public void send(SendMessageRequest req) {

        Conversation conv = conversationRepo.findById(req.conversationId)
                .orElseThrow(() -> new RuntimeException("Conversation introuvable"));

        Long receiverId;

        if (req.senderId.equals(conv.getUser1Id())) {
            receiverId = conv.getUser2Id();
        } else if (req.senderId.equals(conv.getUser2Id())) {
            receiverId = conv.getUser1Id();
        } else {
            throw new RuntimeException("Sender non autorisé dans cette conversation");
        }

        Message m = new Message();
        m.setConversationId(req.conversationId);
        m.setSenderId(req.senderId);
        m.setReceiverId(receiverId);
        m.setContent(req.content);

        messageRepo.save(m);
    }
}
