package com.example.taskmanager;


import org.springframework.http.HttpStatus;
import org.springframework.http.HttpStatusCode;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@RestController
public class TaskController {

    private final TaskRepository taskRepository;

    public TaskController(TaskRepository taskRepository){
        this.taskRepository=taskRepository;
    }

    @GetMapping("/tasks")
    public List<Task> getTasks(){
        return taskRepository.findAll();
    }

    @PostMapping("/tasks")
    public Task createTask(@RequestBody Task task){
        return taskRepository.save(task);
    }

    @PutMapping("/tasks/{id}")
    public Task editTask(@PathVariable Long id, @RequestBody Task updatedTask){
        Task originalTask = taskRepository.findById(id).orElseThrow(()-> new ResponseStatusException(HttpStatus.NOT_FOUND, "Task not found"));
        originalTask.setTitle(updatedTask.getTitle());
        originalTask.setCompleted(updatedTask.isCompleted());
        return taskRepository.save(originalTask);
    }

    @DeleteMapping("/tasks/{id}")
    public void deleteTack(@PathVariable Long id){
        Task task = taskRepository.findById(id).orElseThrow(()-> new ResponseStatusException(HttpStatus.NOT_FOUND, "Task not found"));
        taskRepository.delete(task);
    }
}
