
namespace CarPoolXMAUI.Models;

public class Ride
{
    public string Id { get; set; } = "";

    public string From { get; set; } = "";

    public string To { get; set; } = "";

    public string Date { get; set; } = "";

    public string Time { get; set; } = "";

    public string Driver { get; set; } = "";

    public string Car { get; set; } = "";

    public int Seats { get; set; }

    public decimal Price { get; set; }

    public string Status { get; set; } = "Upcoming";
}


public static class RideData
{
    public static List<Ride> AllRides = new()
    {
        new Ride
        {
            Id = "1",
            From = "Andheri",
            To = "Powai",
            Date = "20 Dec 2026",
            Time = "8:30 AM",
            Driver = "Rahul S.",
            Car = "Honda City - MH 02 AB 1234",
            Seats = 2,
            Price = 75,
            Status = "Upcoming"
        },

        new Ride
        {
            Id = "2",
            From = "BKC",
            To = "Andheri",
            Date = "21 Dec 2026",
            Time = "9:00 AM",
            Driver = "Neha K.",
            Car = "Hyundai i20",
            Seats = 1,
            Price = 60,
            Status = "Upcoming"
        },

        new Ride
        {
            Id = "3",
            From = "Thane",
            To = "Powai",
            Date = "22 Dec 2026",
            Time = "8:00 AM",
            Driver = "Amit P.",
            Car = "Maruti Swift",
            Seats = 3,
            Price = 90,
            Status = "Upcoming"
        },

        new Ride
        {
            Id = "4",
            From = "Vasai",
            To = "Andheri",
            Date = "01 Dec 2026",
            Time = "7:30 AM",
            Driver = "Karan M.",
            Car = "Tata Nexon",
            Seats = 2,
            Price = 100,
            Status = "Past"
        }
    };
}
