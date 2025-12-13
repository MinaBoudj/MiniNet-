package com.mininet.repository;

import com.mininet.entity.Post;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface PostRepository extends JpaRepository<Post, Long> {

    @Query("""
        SELECT p FROM Post p
        WHERE p.userId IN :userIds
        ORDER BY p.createdAt DESC
    """)
    List<Post> findByUserIdsOrderByCreatedAtDesc(@Param("userIds") List<Long> userIds);
}
