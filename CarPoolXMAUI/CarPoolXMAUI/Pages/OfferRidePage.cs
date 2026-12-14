
using CarPoolXMAUI.Models;

namespace CarPoolXMAUI.Pages;

public class OfferRidePage : ContentPage
{
    private Entry fromEntry;
    private Entry toEntry;
    private Entry dateEntry;
    private Entry timeEntry;
    private Entry seatsEntry;
    private Entry priceEntry;

    public OfferRidePage()
    {
        Title = "Offer Ride";

        fromEntry = CreateEntry("Starting Location");
        toEntry = CreateEntry("Destination");
        dateEntry = CreateEntry("Travel Date (DD/MM/YYYY)");
        timeEntry = CreateEntry("Departure Time");
        seatsEntry = CreateEntry("Available Seats", Keyboard.Numeric);
        priceEntry = CreateEntry("Price per Seat (₹)", Keyboard.Numeric);

        var publishButton = new Button
        {
            Text = "Publish Ride"
        };

        publishButton.Clicked += PublishRide;

        Content = new ScrollView
        {
            Content = new VerticalStackLayout
            {
                Padding = 20,
                Spacing = 15,

                Children =
                {
                    new Label
                    {
                        Text = "Offer a Ride",
                        FontSize = 24,
                        FontAttributes = FontAttributes.Bold,
                        TextColor = Color.FromArgb("#17233D")
                    },

                    new Label
                    {
                        Text = "Share your journey with other travellers.",
                        FontSize = 13,
                        TextColor = Colors.Gray
                    },

                    fromEntry,
                    toEntry,
                    dateEntry,
                    timeEntry,
                    seatsEntry,
                    priceEntry,
                    publishButton
                }
            }
        };
    }

    private Entry CreateEntry(
        string placeholder,
        Keyboard? keyboard = null)
    {
        return new Entry
        {
            Placeholder = placeholder,
            Keyboard = keyboard ?? Keyboard.Default,
            BackgroundColor = Colors.White
        };
    }

    private async void PublishRide(object? sender, EventArgs e)
    {
        if (string.IsNullOrWhiteSpace(fromEntry.Text) ||
            string.IsNullOrWhiteSpace(toEntry.Text) ||
            string.IsNullOrWhiteSpace(dateEntry.Text) ||
            string.IsNullOrWhiteSpace(timeEntry.Text) ||
            !int.TryParse(seatsEntry.Text, out int seats) ||
            !decimal.TryParse(priceEntry.Text, out decimal price))
        {
            await DisplayAlert(
                "Validation",
                "Please enter valid details in all fields.",
                "OK");

            return;
        }

        if (fromEntry.Text.Trim().Equals(
                toEntry.Text.Trim(),
                StringComparison.OrdinalIgnoreCase) ||
            seats < 1 || price < 1)
        {
            await DisplayAlert(
                "Invalid Details",
                "Enter different locations and positive seat and price values.",
                "OK");

            return;
        }

        var newRide = new Ride
        {
            Id = Guid.NewGuid().ToString(),
            From = fromEntry.Text.Trim(),
            To = toEntry.Text.Trim(),
            Date = dateEntry.Text,
            Time = timeEntry.Text,
            Driver = "User Name",
            Car = "Vehicle details pending",
            Seats = seats,
            Price = price,
            Status = "Upcoming"
        };

        RideData.AllRides.Insert(0, newRide);

        await DisplayAlert(
            "Success",
            "Your ride has been published successfully!",
            "OK");

        fromEntry.Text = "";
        toEntry.Text = "";
        dateEntry.Text = "";
        timeEntry.Text = "";
        seatsEntry.Text = "";
        priceEntry.Text = "";
    }
}
