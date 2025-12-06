//composant: MessageManager
package com.mininet.service;

import com.mininet.dto.MessageDTO;
import com.mininet.entity.Message;
import com.mininet.repository.MessageRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class MessageManager {

    @Autowired
    private MessageRepository messageRepository;

    @Autowired
    private NotificationService notificationService;

    // Port: receive_sendMessage
    public MessageDTO receiveSendMessage(Long senderId, Long receiverId, String content) {
        MessageDTO messageDTO = querySendMessage(senderId, receiverId, content);

        // Port: send_sendNotif (calls Notification Service via RPC)
        notificationService.receiveSendNotif(receiverId, "MESSAGE",
                "New message from user " + senderId);

        return messageDTO;
    }

    // Port: send_querySendMessage (calls DataBase)
    private MessageDTO querySendMessage(Long senderId, Long receiverId, String content) {
        Message message = new Message();
        message.setSenderId(senderId);
        message.setReceiverId(receiverId);
        message.setContent(content);
        Message savedMessage = messageRepository.save(message);
        return convertToDTO(savedMessage);
    }

    // Port: receive_getMessages
    public List<MessageDTO> receiveGetMessages(Long senderId, Long receiverId) {
        return messageRepository.findBySenderIdAndReceiverIdOrderByCreatedAtDesc(senderId, receiverId)
                .stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }

    private MessageDTO convertToDTO(Message message) {
        return new MessageDTO(message.getId(), message.getSenderId(),
                message.getReceiverId(), message.getContent(),
                message.getReadStatus(), message.getCreatedAt());
    }
}