namespace StudentConnectMAUI.Components;

public partial class StudentCard : ContentView
{
    public static readonly BindableProperty StudentNameProperty =
        BindableProperty.Create(
            nameof(StudentName),
            typeof(string),
            typeof(StudentCard),
            "Not provided");

    public static readonly BindableProperty RollNumberProperty =
        BindableProperty.Create(
            nameof(RollNumber),
            typeof(string),
            typeof(StudentCard),
            "Not provided");

    public static readonly BindableProperty DepartmentProperty =
        BindableProperty.Create(
            nameof(Department),
            typeof(string),
            typeof(StudentCard),
            "Not provided");

    public string StudentName
    {
        get => (string)GetValue(StudentNameProperty);
        set => SetValue(StudentNameProperty, value);
    }

    public string RollNumber
    {
        get => (string)GetValue(RollNumberProperty);
        set => SetValue(RollNumberProperty, value);
    }

    public string Department
    {
        get => (string)GetValue(DepartmentProperty);
        set => SetValue(DepartmentProperty, value);
    }

    public StudentCard()
    {
        InitializeComponent();
    }
}