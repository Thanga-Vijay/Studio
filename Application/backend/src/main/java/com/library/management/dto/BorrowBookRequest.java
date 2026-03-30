package com.library.management.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Getter;
import lombok.Setter;

import java.time.LocalDate;

@Getter
@Setter
public class BorrowBookRequest {

    @NotNull
    private Long bookId;

    @NotBlank
    private String borrowerName;

    @NotBlank
    @Email
    private String borrowerEmail;

    @NotNull
    private LocalDate dueDate;
}
