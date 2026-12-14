
namespace CarPoolXMAUI;

public partial class App : Application
{
    public App()
    {
        InitializeComponent();
    }

    protected override Window CreateWindow(
        IActivationState? activationState)
    {
        return new Window(
            new NavigationPage(new Pages.SplashPage()));
    }

    public static void OpenMainApp()
    {
        Application.Current!.Windows[0].Page =
            new AppShell();
    }
}
