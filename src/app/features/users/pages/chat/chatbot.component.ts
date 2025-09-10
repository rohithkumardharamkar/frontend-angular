import { NgClass, NgFor, NgIf } from '@angular/common';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
@Component({
  selector: 'app-chatbot',
  imports: [FormsModule,HttpClientModule],
  templateUrl: './chatbot.component.html',
  styleUrl: './chatbot.component.css'
})
export class ChatbotComponent implements OnInit  {
   constructor(private http:HttpClient){}
  message: string = '';
  messages:string[]=[]
   responses:string[]=[]
   obj:any
   data:any
   ngOnInit(): void {
   this.fetch()
   }
   fetch()
   {
     this.http.get<any>('http://127.0.0.1:4000/campaigns').subscribe((respose)=>{
       this.obj=respose.r    
       console.log("data",this.obj);
     })
 
   }
  
   
  
   sendMessage() {
   
    console.log("h",this.obj);
    
       
      this.http.post('http://127.0.0.1:4000/users/chat',{'question':JSON.stringify(this.obj)+' tell about category wise details like campaign and other filed and how much money is contribute and and how much remainig analy how the payments are occuring  only abou t my jso dont refere other fields and dont give any json data only text in clear and detail way dont give unnecessary stuff answerr to my queston only' }).subscribe((response)=>{
        console.log(response);
        this.data=response
        
      })
   }

   sendMessage1()
   {
    this.http.post('http://127.0.0.1:4000/users/chat',{'question':JSON.stringify(this.obj)+' analyze the campaigns which are not veiffed and blackliste and stayus is still pending dont give raq data analyze in category on which date all parametes with campagn name and ngo  name and their lovcation dont give unnessary stuff answer to my question only' }).subscribe((response)=>{
      console.log(response);
      this.data=response
      
    })
   }
   sendQ(el:any)
   {
    this.http.post('http://127.0.0.1:4000/users/chat',{'question':'answer only when i ask when i ask abou the  data present in '+ JSON.stringify(this.obj)+'else when i ask other tell simply i dont knon be straigh forard dont answer ununcessary naswer only anwer to my question dont sayunncessary thing my question is here'+el}).subscribe((response)=>{
      console.log(response);
      this.data=response
      
    })    
   }

   
  


}
