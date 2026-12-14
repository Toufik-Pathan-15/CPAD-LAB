
namespace CarPoolXMAUI.Pages;

public class SettingsPage : ContentPage
{
    public SettingsPage()
    {
        Title = "Settings";

        var layout = new VerticalStackLayout
        {
            Padding = 20,
            Spacing = 15,

            Children =
            {
                new Label
                {
                    Text = "Settings",
                    FontSize = 25,
                    FontAttributes = FontAttributes.Bold,
                    TextColor = Color.FromArgb("#17233D")
                }
            }
        };

        AddSetting(layout, "Notifications");
        AddSetting(layout, "Privacy");
        AddSetting(layout, "Change Password");
        AddSetting(layout, "Terms and Conditions");
        AddSetting(layout, "About CarPoolX");

        Content = new ScrollView
        {
            Content = layout
        };
    }

    private void AddSetting(
        VerticalStackLayout layout,
        string title)
    {
        var button = new Button
        {
            Text = title + "     ›",
            BackgroundColor = Colors.White,
            TextColor = Color.FromArgb("#26344D"),
            BorderColor = Color.FromArgb("#E0E5ED"),
            BorderWidth = 1
        };

        button.Clicked += async (s, e) =>
        {
            await DisplayAlert(
                title,
                $"{title} selected.",
                "OK");
        };

        layout.Children.Add(button);
    }
}
