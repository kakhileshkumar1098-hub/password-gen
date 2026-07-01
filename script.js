console.log(`password is running`)

function generatePassword(){
    let chars='ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*'

    let length=8
    let pass=""
    for(let i=1;i<=length;i++){
        let randomIndex=Math.floor(Math.random()*chars.length)
        pass+=chars[randomIndex]
    }
    document.querySelector('#password').value=pass

}

function copyPassword(){
    let pass= document.querySelector('#password')
    pass.select()
    navigator.clipboard.writeText(pass.value)
    alert("password copy")

}