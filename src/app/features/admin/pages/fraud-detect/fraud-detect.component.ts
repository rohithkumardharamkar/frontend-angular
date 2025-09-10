import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-fraud-detect',
  templateUrl: './fraud-detect.component.html',
  styleUrls: ['./fraud-detect.component.css']
})
export class FraudDetectComponent implements OnInit {

  obj: any;
  data: any;

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.fetchCampaigns();
  }

  fetchCampaigns() {
    this.http.get<any>('http://127.0.0.1:5000/campaigns').subscribe(
      (response) => {
        this.obj = response.data;
        console.log('Fetched data:', this.obj);
      },
      (error) => {
        console.error('Error fetching campaigns:', error);
      }
    );
  }

  sendMessage() {
    if (!this.obj) return;

    const prompt = `
Analyze the following JSON data and provide a detailed text summary.
Include category-wise campaign details, contribution amounts, remaining amounts, and how payments are occurring.
Do NOT give JSON or extra explanations. Answer only based on this data:

${JSON.stringify(this.obj)}
    `;

    this.sendChatRequest(prompt);
  }

  sendMessage1() {
    if (!this.obj) return;

    const prompt = `
Analyze the following JSON data and identify campaigns that are not verified, blacklisted, or have pending status.
Provide category-wise details including campaign name, NGO name, location, date, and relevant parameters.
Do NOT give raw JSON or extra info. Answer only based on this data:

${JSON.stringify(this.obj)}
    `;

    this.sendChatRequest(prompt);
  }

  sendQ(question: string) {
    if (!this.obj) return;

    const prompt = `
Only answer questions about the following JSON data. 
If the question is unrelated, respond: "I don't know". 
Provide clear, concise answers without extra information:

Data: ${JSON.stringify(this.obj)}
Question: ${question}
    `;

    this.sendChatRequest(prompt);
  }

  // Reusable method to send chat request
  private sendChatRequest(prompt: string) {
    this.http.post('http://127.0.0.1:5000/users/chat', { question: prompt })
      .subscribe(
        (response) => {
          console.log('Response:', response);
          this.data = response;
        },
        (error) => {
          console.error('Error sending chat request:', error);
        }
      );
  }
}
