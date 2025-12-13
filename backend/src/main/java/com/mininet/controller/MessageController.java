package com.mininet.controller;

import com.mininet.dto.SendMessageRequest;
import com.mininet.entity.Message;
import com.mininet.service.MessageManager;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/messages")
@CrossOrigin("*")
public class MessageController {

    @Autowired MessageManager service;

    @GetMapping("/{convId}")
    public List<Message> list(@PathVariable Long convId) {
        return service.getMessages(convId);
    }

    @PostMapping("/send")
    public void send(@RequestBody SendMessageRequest req) {
        service.send(req);
    }
}
