
using CarPoolXMAUI.Models;

namespace CarPoolXMAUI.Pages;

public class MyTripsPage : ContentPage
{
    private VerticalStackLayout tripList;
    private string selectedStatus = "Upcoming";

    public MyTripsPage()
    {
        Title = "My Trips";

        var upcomingButton = new Button
        {
            Text = "Upcoming"
        };

        var pastButton = new Button
        {
            Text = "Past",
            BackgroundColor = Color.FromArgb("#E8EBF0"),
            TextColor = Colors.Black
        };

        upcomingButton.Clicked += (s, e) =>
        {
            selectedStatus = "Upcoming";
            UpdateTrips();
        };

        pastButton.Clicked += (s, e) =>
        {
            selectedStatus = "Past";
            UpdateTrips();
        };

        tripList = new VerticalStackLayout
        {
            Spacing = 12
        };

        Content = new VerticalStackLayout
        {
            Padding = 18,
            Spacing = 16,

            Children =
            {
                new Label
                {
                    Text = "My Trips",
                    FontSize = 24,
                    FontAttributes = FontAttributes.Bold,
                    TextColor = Color.FromArgb("#17233D")
                },

                new Grid
                {
                    ColumnDefinitions =
                    {
                        new ColumnDefinition(GridLength.Star),
                        new ColumnDefinition(GridLength.Star)
                    },
                    ColumnSpacing = 10,
                    Children =
                    {
                        upcomingButton,
                        pastButton
                    }
                },

                tripList
            }
        };

        Grid.SetColumn(pastButton, 1);

        UpdateTrips();
    }

    private void UpdateTrips()
    {
        tripList.Children.Clear();

        var filtered = RideData.AllRides
            .Where(r => r.Status == selectedStatus)
            .ToList();

        if (filtered.Count == 0)
        {
            tripList.Children.Add(new Label
            {
                Text = "No trips found.",
                FontSize = 15,
                TextColor = Colors.Gray,
                HorizontalTextAlignment = TextAlignment.Center,
                Margin = 20
            });

            return;
        }

        foreach (var ride in filtered)
        {
            var button = new Button
            {
                Text = $"{ride.From} → {ride.To}\n" +
                       $"{ride.Driver} | {ride.Date}\n" +
                       $"{ride.Time} | ₹{ride.Price}",
                BackgroundColor = Colors.White,
                TextColor = Color.FromArgb("#17233D"),
                BorderColor = Color.FromArgb("#DDE2E9"),
                BorderWidth = 1,
                CornerRadius = 12,
                HeightRequest = 95
            };

            button.Clicked += async (s, e) =>
            {
                await Shell.Current.GoToAsync(
                    nameof(TripDetailsPage),
                    new Dictionary<string, object>
                    {
                        ["SelectedRide"] = ride
                    });
            };

            tripList.Children.Add(button);
        }
    }
}
