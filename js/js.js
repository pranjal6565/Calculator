function appendvalue (value)
{
    a=document.getElementById('Display');
    Display.value +=value;
}
function calculateResult()
{
    a=document.getElementById('Display');
    try
    {
        Display.value=eval(Display.value);
    }
    catch (error)
    {
        Display.value=error;
    }
    
}
function clearDisplay ()
{
    a=document.getElementById('Display');
    Display.value ='';
}