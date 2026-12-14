document.querySelector(".translation-button").addEventListener("click",async()=>{
    const sourceText = document.getElementById("source").value;

    const result = await fetch("/translator",{
        method: "POST",
        headers: {
            'Content-Type': "application/json" 
        },

        body: JSON.stringify({
            text: sourceText
        })

       
    });

    const translationData = await result.json();
    document.getElementById("target").value = translationData.translation;

});


