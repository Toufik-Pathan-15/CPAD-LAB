
namespace CarPoolXMAUI.Pages;

public class WelcomePage : ContentPage
{
    public WelcomePage()
    {
        BackgroundColor = Colors.White;

        Content = new ScrollView
        {
            Content = new VerticalStackLayout
            {
                Padding = 25,
                Spacing = 20,
                VerticalOptions = LayoutOptions.Center,

                Children =
                {
                   LogoView.Create(125),

                    new Label
                    {
                        Text = "Your Route. Your People. Your Ride.",
                        FontSize = 13,
                        FontAttributes = FontAttributes.Bold,
                        HorizontalTextAlignment = TextAlignment.Center,
                        TextColor = Color.FromArgb("#333333")
                    },

                    new Label
                    {
                        Text = "Share your journey, save your cost.\nMeet people going your way.",
                        FontSize = 13,
                        HorizontalTextAlignment = TextAlignment.Center,
                        TextColor = Colors.Gray
                    },

                    new Label
                    {
                        Text = "🚗  Travel Together, Save Together!",
                        FontSize = 17,
                        HorizontalTextAlignment = TextAlignment.Center,
                        Margin = new Thickness(0, 15)
                    },

                    new Button
                    {
                        Text = "Get Started     →",
                        Command = new Command(async () =>
                        {
                            await Navigation.PushAsync(
                                new LoginPage());
                        })
                    },

                    new Button
                    {
                        Text = "Create Account",
                        BackgroundColor = Colors.White,
                        TextColor = Color.FromArgb("#1555ED"),
                        BorderColor = Color.FromArgb("#1555ED"),
                        BorderWidth = 1,
                        Command = new Command(async () =>
                        {
                            await Navigation.PushAsync(
                                new SignUpPage());
                        })
                    }
                }
            }
        };
    }
}
