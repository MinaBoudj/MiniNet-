package com.mininet.repository;

import com.mininet.entity.Message;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface MessageRepository extends JpaRepository<Message, Long> {
    List<Message> findBySenderIdAndReceiverIdOrderByCreatedAtDesc(Long senderId, Long receiverId);
    List<Message> findByReceiverId(Long receiverId);
    List<Message> findByReceiverIdAndReadStatusFalse(Long receiverId);
}