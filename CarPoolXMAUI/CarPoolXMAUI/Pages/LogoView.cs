
namespace CarPoolXMAUI.Pages;

public static class LogoView
{
    public static Image Create(double height = 110)
    {
        return new Image
        {
            Source = "carpoolx_logo.png",
            Aspect = Aspect.AspectFit,
            HeightRequest = height,
            WidthRequest = 240,
            HorizontalOptions = LayoutOptions.Center
        };
    }
}
