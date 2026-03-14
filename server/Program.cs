var builder = WebApplication.CreateBuilder(args);

builder.Services.AddCors();

var app = builder.Build();

app.UseCors(policy =>
    policy.AllowAnyOrigin()
          .AllowAnyMethod()
          .AllowAnyHeader()
);

var records = new List<Record>
{
    new Record
    {
        Id = 1,
        Name = "Project Alpha",
        Category = "Project",
        Status = "Active",
        Description = "Main internal development project"
    },
    new Record
    {
        Id = 2,
        Name = "Customer John",
        Category = "Customer",
        Status = "Inactive",
        Description = "Enterprise client"
    },
    new Record
    {
        Id = 3,
        Name = "UI Redesign",
        Category = "Task",
        Status = "Active",
        Description = "Redesign company dashboard"
    },
    new Record
    {
        Id = 4,
        Name = "Employee Jane",
        Category = "Employee",
        Status = "Active",
        Description = "Frontend developer"
    },
    new Record
    {
        Id = 5,
        Name = "Project Beta",
        Category = "Project",
        Status = "Pending",
        Description = "Upcoming release project"
    }
};

app.MapGet("/records", () =>
{
    return Results.Ok(records);
});

app.MapPut("/records/{id}", (int id, Record updatedRecord) =>
{
    var record = records.FirstOrDefault(r => r.Id == id);

    if (record == null)
    {
        return Results.NotFound();
    }

    record.Name = updatedRecord.Name;
    record.Category = updatedRecord.Category;
    record.Status = updatedRecord.Status;
    record.Description = updatedRecord.Description;

    return Results.Ok(record);
});

app.Run();

class Record
{
    public int Id { get; set; }

    public required string Name { get; set; } = "";

    public required string Category { get; set; } = "";

    public required string Status { get; set; } = "";

    public required string Description { get; set; } = "";
}