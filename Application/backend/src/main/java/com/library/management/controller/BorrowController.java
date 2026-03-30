package com.library.management.controller;

import com.library.management.dto.BorrowBookRequest;
import com.library.management.entity.BorrowRecord;
import com.library.management.service.BorrowService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/borrows")
@RequiredArgsConstructor
public class BorrowController {

    private final BorrowService borrowService;

    @GetMapping
    public List<BorrowRecord> getAllBorrowRecords() {
        return borrowService.getAllRecords();
    }

    @GetMapping("/active")
    public List<BorrowRecord> getActiveBorrowRecords() {
        return borrowService.getActiveRecords();
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public BorrowRecord borrowBook(@Valid @RequestBody BorrowBookRequest request) {
        return borrowService.borrowBook(request);
    }

    @PostMapping("/{recordId}/return")
    public BorrowRecord returnBook(@PathVariable Long recordId) {
        return borrowService.returnBook(recordId);
    }
}
