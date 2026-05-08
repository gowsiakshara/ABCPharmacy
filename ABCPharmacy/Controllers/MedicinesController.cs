using Microsoft.AspNetCore.Mvc;
using System.Text.Json;

[ApiController]
[Route("api/[controller]")]
public class MedicinesController : ControllerBase
{
    private readonly string filePath = "Data/medicines.json";

    [HttpGet]
    public IActionResult Get()
    {
        if (!System.IO.File.Exists(filePath))
            return Ok(new List<Medicine>());

        var json = System.IO.File.ReadAllText(filePath);

        var medicines = JsonSerializer.Deserialize<List<Medicine>>(
        json,
        new JsonSerializerOptions
        {
            PropertyNameCaseInsensitive = true
        });

        return Ok(medicines);
    }

    [HttpPost]
    public IActionResult Post([FromBody] Medicine medicine)
    {
        List<Medicine> medicines = new();

        if (System.IO.File.Exists(filePath))
        {
            var json = System.IO.File.ReadAllText(filePath);
            medicines = JsonSerializer.Deserialize<List<Medicine>>(json) ?? new();
        }

        medicine.Id = medicines.Count == 0 ? 1 : medicines.Max(x => x.Id) + 1;

        medicines.Add(medicine);

        var updatedJson = JsonSerializer.Serialize(
            medicines,
            new JsonSerializerOptions { WriteIndented = true });

        System.IO.File.WriteAllText(filePath, updatedJson);

        return Ok(medicine);
    }
}