
using CarPoolXMAUI.Models;

namespace CarPoolXMAUI.Pages;

public class HomePage : ContentPage
{
    public HomePage()
    {
        Title = "Home";

        var searchEntry = new Entry
        {
            Placeholder = "Search by route, location or area"
        };

        var upcomingTitle = new Label
        {
            Text = "Upcoming Trips",
            FontSize = 18,
            FontAttributes = FontAttributes.Bold,
            TextColor = Color.FromArgb("#17233D")
        };

        var seeAll = new Button
        {
            Text = "See All",
            BackgroundColor = Colors.Transparent,
            TextColor = Color.FromArgb("#1555ED"),
            HeightRequest = 38
        };

        seeAll.Clicked += async (s, e) =>
        {
            await Shell.Current.GoToAsync("//mytrips");
        };

        var trip = new Ride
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
        };

        var tripButton = new Button
        {
            Text = "Andheri → Powai\nRahul S. | 8:30 AM\n₹75 per person",
            BackgroundColor = Colors.White,
            TextColor = Color.FromArgb("#17233D"),
            BorderColor = Color.FromArgb("#E0E5ED"),
            BorderWidth = 1,
            CornerRadius = 12,
            HeightRequest = 90
        };

        tripButton.Clicked += async (s, e) =>
        {
            await Shell.Current.GoToAsync(
                nameof(TripDetailsPage),
                new Dictionary<string, object>
                {
                    ["SelectedRide"] = trip
                });
        };

        var routes = new VerticalStackLayout
        {
            Spacing = 10,
            Children =
            {
                CreateRoute("Andheri → Powai"),
                CreateRoute("BKC → Andheri"),
                CreateRoute("Thane → Powai"),
                CreateRoute("Vasai → Andheri")
            }
        };

        Content = new ScrollView
        {
            Content = new VerticalStackLayout
            {
                Padding = 18,
                Spacing = 15,

                Children =
                {
                    new Label
                    {
                        Text = "Good Morning,\nUserName",
                        FontSize = 21,
                        FontAttributes = FontAttributes.Bold,
                        TextColor = Color.FromArgb("#17233D")
                    },

                    searchEntry,

                    new Border
                    {
                        BackgroundColor = Color.FromArgb("#E3F4FF"),
                        StrokeThickness = 0,
                        Padding = 18,
                        StrokeShape = new Microsoft.Maui.Controls.Shapes.RoundRectangle
                        {
                            CornerRadius = 15
                        },
                        Content = new VerticalStackLayout
                        {
                            Children =
                            {
                                new Label
                                {
                                    Text = "Share Rides\nSave Costs\nHelp the Environment",
                                    FontSize = 19,
                                    FontAttributes = FontAttributes.Bold,
                                    TextColor = Color.FromArgb("#123B85")
                                },

                                new Label
                                {
                                    Text = "🚗 Better journeys start together!",
                                    FontSize = 13
                                }
                            }
                        }
                    },

                    new HorizontalStackLayout
                    {
                        Children =
                        {
                            upcomingTitle,
                            new HorizontalStackLayout
                            {
                                HorizontalOptions = LayoutOptions.EndAndExpand,
                                Children = { seeAll }
                            }
                        }
                    },

                    tripButton,

                    new Label
                    {
                        Text = "Popular Routes",
                        FontSize = 18,
                        FontAttributes = FontAttributes.Bold,
                        TextColor = Color.FromArgb("#17233D")
                    },

                    routes
                }
            }
        };
    }

    private View CreateRoute(string route)
    {
        return new Border
        {
            BackgroundColor = Colors.White,
            Stroke = Color.FromArgb("#E0E5ED"),
            StrokeShape = new Microsoft.Maui.Controls.Shapes.RoundRectangle
            {
                CornerRadius = 10
            },
            Padding = 13,
            Content = new Label
            {
                Text = "📍  " + route,
                FontSize = 13,
                TextColor = Color.FromArgb("#28446F")
            }
        };
    }
}
