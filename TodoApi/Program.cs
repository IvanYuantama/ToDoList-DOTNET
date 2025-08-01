// Tambahkan using statements ini di bagian atas file Anda
using Microsoft.EntityFrameworkCore;
using TodoApi.Models; // Pastikan namespace ini sesuai dengan lokasi file TodoContext.cs Anda

// using statements lain yang sudah ada
using Microsoft.AspNetCore.Builder;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.Hosting;
using Microsoft.OpenApi.Models;

var builder = WebApplication.CreateBuilder(args);

// Tambahkan layanan ke container
builder.Services.AddControllers();

// --->  TAMBAHKAN KODE DI BAWAH INI <---
// Mendaftarkan DbContext untuk Dependency Injection agar bisa digunakan di Controller
builder.Services.AddDbContext<TodoContext>(opt =>
    opt.UseInMemoryDatabase("TodoList"));
// ------------------------------------

builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen(c =>
{
    c.SwaggerDoc("v1", new OpenApiInfo
    {
        Title = "Todo API",
        Version = "v1",
        Description = "Simple Todo API for Vite + React frontend"
    });
});

// Tambahkan CORS agar React frontend dapat mengakses API ini
builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowFrontend",
        policy =>
        {
            policy.WithOrigins("http://localhost:5173") // sesuaikan port React kamu
                  .AllowAnyHeader()
                  .AllowAnyMethod();
        });
});

var app = builder.Build();

// Konfigurasi middleware
if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI(c =>
    {
        c.SwaggerEndpoint("/swagger/v1/swagger.json", "Todo API V1");
    });
}

app.UseHttpsRedirection();

app.UseCors("AllowFrontend");

app.UseAuthorization();

app.MapControllers();

app.Run();