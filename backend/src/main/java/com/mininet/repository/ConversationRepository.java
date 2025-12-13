package com.mininet.repository;

import com.mininet.entity.Conversation;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface ConversationRepository extends JpaRepository<Conversation, Long> {

    @Query("""
      SELECT c FROM Conversation c
      WHERE c.user1Id = :userId OR c.user2Id = :userId
    """)
    List<Conversation> findByUser(Long userId);

    @Query("""
      SELECT c FROM Conversation c
      WHERE (c.user1Id = :u1 AND c.user2Id = :u2)
         OR (c.user1Id = :u2 AND c.user2Id = :u1)
    """)
    Optional<Conversation> findBetweenUsers(Long u1, Long u2);
}
