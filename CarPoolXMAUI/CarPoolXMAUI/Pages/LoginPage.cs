
namespace CarPoolXMAUI.Pages;

public class LoginPage : ContentPage
{
    private Entry emailEntry;
    private Entry passwordEntry;

    public LoginPage()
    {
        Title = "Login";
        BackgroundColor = Colors.White;

        emailEntry = new Entry
        {
            Placeholder = "Email or Phone Number",
            Keyboard = Keyboard.Email
        };

        passwordEntry = new Entry
        {
            Placeholder = "Password",
            IsPassword = true
        };

        var loginButton = new Button
        {
            Text = "Login"
        };

        loginButton.Clicked += LoginButton_Clicked;

        var signupButton = new Button
        {
            Text = "Don't have an account? Sign-Up",
            BackgroundColor = Colors.Transparent,
            TextColor = Color.FromArgb("#1555ED")
        };

        signupButton.Clicked += async (s, e) =>
        {
            await Navigation.PushAsync(new SignUpPage());
        };

        Content = new ScrollView
        {
            Content = new VerticalStackLayout
            {
                Padding = 25,
                Spacing = 18,
                VerticalOptions = LayoutOptions.Center,

                Children =
                {
                    LogoView.Create(110),

                    new Label
                    {
                        Text = "CarPoolX",
                        FontSize = 30,
                        FontAttributes = FontAttributes.Bold,
                        TextColor = Color.FromArgb("#123B85"),
                        HorizontalTextAlignment = TextAlignment.Center
                    },

                    new Label
                    {
                        Text = "Welcome Back",
                        FontSize = 24,
                        FontAttributes = FontAttributes.Bold,
                        TextColor = Color.FromArgb("#17233D")
                    },

                    new Label
                    {
                        Text = "Login to continue your journey",
                        TextColor = Colors.Gray,
                        FontSize = 13
                    },

                    emailEntry,
                    passwordEntry,
                    loginButton,
                    signupButton
                }
            }
        };
    }

    private async void LoginButton_Clicked(
        object? sender, EventArgs e)
    {
        if (string.IsNullOrWhiteSpace(emailEntry.Text) ||
            string.IsNullOrWhiteSpace(passwordEntry.Text))
        {
            await DisplayAlert(
                "Validation",
                "Please enter email and password.",
                "OK");

            return;
        }

        await DisplayAlert(
            "Success",
            "Login successful!",
            "Continue");

        App.OpenMainApp();
    }
}
