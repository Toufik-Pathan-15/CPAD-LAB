
using CarPoolXMAUI.Models;

namespace CarPoolXMAUI.Pages;

public class TripDetailsPage : ContentPage, IQueryAttributable
{
    private Ride? selectedRide;
    private readonly VerticalStackLayout detailsLayout;

    public TripDetailsPage()
    {
        Title = "Trip Details";

        detailsLayout = new VerticalStackLayout
        {
            Padding = 20,
            Spacing = 15
        };

        Content = new ScrollView
        {
            Content = detailsLayout
        };
    }

    public void ApplyQueryAttributes(
        IDictionary<string, object> query)
    {
        if (query.TryGetValue("SelectedRide", out var value) &&
            value is Ride ride)
        {
            selectedRide = ride;
            ShowDetails();
        }
    }

    private void ShowDetails()
    {
        if (selectedRide == null)
            return;

        detailsLayout.Children.Clear();

        detailsLayout.Children.Add(new Label
        {
            Text = "Trip Details",
            FontSize = 24,
            FontAttributes = FontAttributes.Bold,
            TextColor = Color.FromArgb("#17233D")
        });

        detailsLayout.Children.Add(new Label
        {
            Text = $"{selectedRide.From} → {selectedRide.To}",
            FontSize = 22,
            FontAttributes = FontAttributes.Bold,
            TextColor = Color.FromArgb("#123B85")
        });

        AddDetail("Date", selectedRide.Date);
        AddDetail("Departure", selectedRide.Time);
        AddDetail("Driver", selectedRide.Driver);
        AddDetail("Vehicle", selectedRide.Car);
        AddDetail("Available Seats", selectedRide.Seats.ToString());
        AddDetail("Cost per Person", "₹" + selectedRide.Price);

        detailsLayout.Children.Add(new Label
        {
            Text = "Pickup Location",
            FontSize = 17,
            FontAttributes = FontAttributes.Bold,
            TextColor = Color.FromArgb("#17233D")
        });

        AddDetail("Pickup", selectedRide.From + " Station");

        detailsLayout.Children.Add(new Label
        {
            Text = "Drop Location",
            FontSize = 17,
            FontAttributes = FontAttributes.Bold,
            TextColor = Color.FromArgb("#17233D")
        });

        AddDetail("Destination", selectedRide.To);

        var requestButton = new Button
        {
            Text = "Request Seat"
        };

        requestButton.Clicked += async (s, e) =>
        {
            await DisplayAlert(
                "Seat Requested",
                "Your seat request has been submitted.",
                "OK");
        };

        detailsLayout.Children.Add(requestButton);
    }

    private void AddDetail(string title, string value)
    {
        detailsLayout.Children.Add(new Border
        {
            BackgroundColor = Colors.White,
            Stroke = Color.FromArgb("#E0E5ED"),
            StrokeShape = new Microsoft.Maui.Controls.Shapes.RoundRectangle
            {
                CornerRadius = 10
            },
            Padding = 14,
            Content = new VerticalStackLayout
            {
                Spacing = 5,
                Children =
                {
                    new Label
                    {
                        Text = title,
                        FontSize = 12,
                        TextColor = Colors.Gray
                    },

                    new Label
                    {
                        Text = value,
                        FontSize = 15,
                        FontAttributes = FontAttributes.Bold,
                        TextColor = Color.FromArgb("#17233D")
                    }
                }
            }
        });
    }
}
