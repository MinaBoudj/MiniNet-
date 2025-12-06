package com.mininet.controller;

import com.mininet.dto.MessageDTO;
import com.mininet.dto.SendMessageRequest;
import com.mininet.service.MessageManager;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/messages")
@CrossOrigin(origins = "*")
public class MessageController {

    @Autowired
    private MessageManager messageManager;

    // Port: send_sendMessage
    @PostMapping("/send/{senderId}")
    public ResponseEntity<?> sendMessage(@PathVariable Long senderId,
                                         @RequestBody SendMessageRequest request) {
        MessageDTO message = messageManager.receiveSendMessage(senderId,
                request.getReceiverId(),
                request.getContent());
        return ResponseEntity.status(201).body(message);
    }

    // Port: send_getMessages (display_messages)
    @GetMapping("/{senderId}/{receiverId}")
    public ResponseEntity<List<MessageDTO>> getMessages(@PathVariable Long senderId,
                                                        @PathVariable Long receiverId) {
        List<MessageDTO> messages = messageManager.receiveGetMessages(senderId, receiverId);
        return ResponseEntity.ok(messages);
    }
}