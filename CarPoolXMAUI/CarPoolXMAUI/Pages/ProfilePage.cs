
namespace CarPoolXMAUI.Pages;

public class ProfilePage : ContentPage
{
    public ProfilePage()
    {
        Title = "Profile";

        var options = new VerticalStackLayout
        {
            Spacing = 12
        };

        AddOption(options, "Personal Information");
        AddOption(options, "My Vehicles");
        AddOption(options, "Payment Methods");

        var settingsButton = new Button
        {
            Text = "⚙  Settings",
            BackgroundColor = Colors.White,
            TextColor = Color.FromArgb("#1555ED"),
            BorderColor = Color.FromArgb("#E0E5ED"),
            BorderWidth = 1
        };

        settingsButton.Clicked += async (s, e) =>
        {
            await Shell.Current.GoToAsync(
                nameof(SettingsPage));
        };

        AddOption(options, "Help & Support");

        var logoutButton = new Button
        {
            Text = "Logout",
            BackgroundColor = Color.FromArgb("#E34C4C")
        };

        logoutButton.Clicked += async (s, e) =>
        {
            bool confirm = await DisplayAlert(
                "Logout",
                "Are you sure you want to logout?",
                "Yes",
                "No");

            if (confirm)
            {
                Application.Current!.Windows[0].Page =
                    new NavigationPage(new LoginPage());
            }
        };

        Content = new ScrollView
        {
            Content = new VerticalStackLayout
            {
                Padding = 18,
                Spacing = 16,

                Children =
                {
                    new Label
                    {
                        Text = "My Profile",
                        FontSize = 24,
                        FontAttributes = FontAttributes.Bold,
                        TextColor = Color.FromArgb("#17233D")
                    },

                    new Border
                    {
                        BackgroundColor = Colors.White,
                        Stroke = Colors.Transparent,
                        Padding = 25,
                        StrokeShape = new Microsoft.Maui.Controls.Shapes.RoundRectangle
                        {
                            CornerRadius = 15
                        },

                        Content = new VerticalStackLayout
                        {
                            HorizontalOptions = LayoutOptions.Center,
                            Spacing = 8,

                            Children =
                            {
                                new Label
                                {
                                    Text = "👤",
                                    FontSize = 60,
                                    HorizontalTextAlignment = TextAlignment.Center
                                },

                                new Label
                                {
                                    Text = "User Name",
                                    FontSize = 19,
                                    FontAttributes = FontAttributes.Bold,
                                    TextColor = Color.FromArgb("#17233D"),
                                    HorizontalTextAlignment = TextAlignment.Center
                                },

                                new Label
                                {
                                    Text = "user@example.com",
                                    FontSize = 12,
                                    TextColor = Colors.Gray,
                                    HorizontalTextAlignment = TextAlignment.Center
                                },

                                new Label
                                {
                                    Text = "✓ Verified User",
                                    FontSize = 12,
                                    TextColor = Color.FromArgb("#00A36C")
                                }
                            }
                        }
                    },

                    new Label
                    {
                        Text = "Account Settings",
                        FontSize = 17,
                        FontAttributes = FontAttributes.Bold,
                        TextColor = Color.FromArgb("#17233D")
                    },

                    options,
                    settingsButton,
                    logoutButton
                }
            }
        };
    }

    private void AddOption(
        VerticalStackLayout parent,
        string title)
    {
        var button = new Button
        {
            Text = title + "     ›",
            BackgroundColor = Colors.White,
            TextColor = Color.FromArgb("#26344D"),
            BorderColor = Color.FromArgb("#E0E5ED"),
            BorderWidth = 1,
            HorizontalOptions = LayoutOptions.Fill
        };

        button.Clicked += async (s, e) =>
        {
            await DisplayAlert(
                title,
                "This section will be implemented later.",
                "OK");
        };

        parent.Children.Add(button);
    }
}
