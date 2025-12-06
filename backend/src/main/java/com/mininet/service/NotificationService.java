package com.mininet.service;

import com.mininet.dto.NotificationDTO;
import com.mininet.entity.Notification;
import com.mininet.repository.NotificationRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class NotificationService {

    @Autowired
    private NotificationRepository notificationRepository;

    // Port: receive_sendNotif
    public void receiveSendNotif(Long userId, String type, String message) {
        querySaveNotif(userId, type, message);
    }

    // Port: send_querySaveNotif (calls DataBase)
    private void querySaveNotif(Long userId, String type, String message) {
        Notification notification = new Notification();
        notification.setUserId(userId);
        notification.setType(type);
        notification.setMessage(message);
        notificationRepository.save(notification);
    }

    // Port: receive_getNotifications
    public List<NotificationDTO> receiveGetNotifications(Long userId) {
        return notificationRepository.findByUserIdOrderByCreatedAtDesc(userId)
                .stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }

    private NotificationDTO convertToDTO(Notification notification) {
        return new NotificationDTO(notification.getId(), notification.getUserId(),
                notification.getType(), notification.getMessage(),
                notification.getReadStatus(), notification.getCreatedAt());
    }
}