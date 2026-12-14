
namespace StudentRegistrationMAUI;

public partial class ProfilePage : ContentPage
{
    private bool isDarkTheme = false;

    public ProfilePage(
        string name,
        string email,
        string phone,
        string gender,
        string course)
    {
        InitializeComponent();

        ProfileName.Text = name;
        ProfileEmail.Text = email;
        ProfilePhone.Text = phone;
        ProfileGender.Text = gender;
        ProfileCourse.Text = course;
    }

    private void OnThemeClicked(
        object sender, EventArgs e)
    {
        if (Application.Current == null)
            return;

        if (!isDarkTheme)
        {
            Application.Current.Resources["PrimaryColor"] =
                Color.FromArgb("#90B4FF");

            Application.Current.Resources["SecondaryColor"] =
                Color.FromArgb("#263653");

            Application.Current.Resources["PageBackground"] =
                Color.FromArgb("#121B2B");

            Application.Current.Resources["CardBackground"] =
                Color.FromArgb("#1E293B");

            Application.Current.Resources["TextColor"] =
                Color.FromArgb("#FFFFFF");

            Application.Current.Resources["MutedTextColor"] =
                Color.FromArgb("#C0CAD9");

            Application.Current.Resources["BorderColor"] =
                Color.FromArgb("#39465A");

            ThemeButton.Text = "Switch to Light Theme";

            isDarkTheme = true;
        }
        else
        {
            Application.Current.Resources["PrimaryColor"] =
                Color.FromArgb("#2457C5");

            Application.Current.Resources["SecondaryColor"] =
                Color.FromArgb("#E8EEFF");

            Application.Current.Resources["PageBackground"] =
                Color.FromArgb("#F5F7FC");

            Application.Current.Resources["CardBackground"] =
                Color.FromArgb("#FFFFFF");

            Application.Current.Resources["TextColor"] =
                Color.FromArgb("#202B3C");

            Application.Current.Resources["MutedTextColor"] =
                Color.FromArgb("#68758A");

            Application.Current.Resources["BorderColor"] =
                Color.FromArgb("#DCE3EF");

            ThemeButton.Text = "Switch to Dark Theme";

            isDarkTheme = false;
        }
    }

    private async void OnBackClicked(
        object sender, EventArgs e)
    {
        await Navigation.PopAsync();
    }
}
