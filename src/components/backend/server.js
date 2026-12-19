const express = require('express');
const mysql = require('mysql');
const cors = require('cors');
const app = express();
require("dotenv").config();



app.use(cors());
app.use(express.json());


const Port = '8080'

const port = process.env.PORT || 10000;

// const apiURL = process.env.REACT_APP_API_URL
// const apiUSER = process.env.REACT_APP_API_USER
// const apiPASSWORD = process.env.REACT_APP_PASSWORD
// const apiDATABASE = process.env.REACT_APP_API_DATANASE



// const db = mysql.createConnection({
//     host: apiURL,
//     user: apiUSER,
//     password: apiPASSWORD,
//     database : apiDATABASE,
// })


const db = mysql.createConnection(
{
    host:'s31.cyber-folks.pl',
    user: 'v55582726',
    password: 'megapunkt500',
    database : 'v55582726_viptour'

}
)

app.post('/reklamacje' , (req,res) => {


    console.log(req.body.Podpisał)
    const Filia = req.body.Filia;
    const Podpisał = req.body.Podpisał;
    const OsobaZgłaszajaca = req.body.OsobaZgłaszajaca;
    const Email = req.body.Email;
    const OpisReklamacji = req.body.OpisReklamacji;
    const Nazwa = req.body.Nazwa;
    const Zadanie = req.body.Zadanie;
    const Kod = req.body.Kod;
    const Zakup = req.body.Zakup;
    const DataSporzadzenia = req.body.DataSporzadzenia;
    const Paragon = req.body.Paragon;
    const Telefon = req.body.Telefon;
    const Wyglad = req.body.Wyglad;
    const Rozpatrzona = req.body.Rozpatrzona
    const DataRozpatrzenia = req.body.DataRozpatrzenia
    
    console.log(Filia)


    db.query("INSERT INTO wydarzenia (Filia,Podpisał,OsobaZgłaszajaca,Email,OpisReklamacji,Nazwa,Zadanie,Kod,Zakup,DataSporzadzenia,Paragon,Telefon,Wyglad,Rozpatrzona,DataRozpatrzenia) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)" , 
        [Filia,Podpisał,OsobaZgłaszajaca,Email,OpisReklamacji,Nazwa,Zadanie,Kod,Zakup,DataSporzadzenia,Paragon,Telefon,Wyglad,Rozpatrzona,DataRozpatrzenia], 
        (err , result) => {
            console.log(result);
            if(err) {
                console.log(err);
            }else{
                res.send('values insered');
            };

        }
    )

})

app.delete('/delete/:item' , (req,res) =>{

    const item = req.params.item;

    db.query("DELETE from wydarzenia WHERE Email = ? " , item ,
        (err,results) => {
            if(err){
                console.log(err);
            }else{
                 console.log(results);
            }
        }
    )

    
})

app.put('/rozpatrzone/:item' , (req,res) =>{

    const item = req.params.item

    db.query("UPDATE wydarzenia SET Rozpatrzona = true WHERE Email = ? " , item  , 
      (err,results) => {
            if(err){
                console.log(err);
            }else{
                 console.log(results);
            }
        }
)
})


app.get( '/' , (req,res) =>{

    console.log('pobrano')
    console.log(req.body)

    const sql = 'SELECT* from wydarzenia'

    db.query(sql,(err,data) => {
        console.log(res.json(data))
    })
})



// app.listen(Port, () =>{
//     console.log('nasluchuje na porcie render')
// })

app.listen(`https://reklamacjenew.onrender.com`, () => {
  console.log(`Serwer nasłuchuje na porcie ${Port}`);
});
