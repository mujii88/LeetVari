package main

import (
	"backend_clone/db"
	"backend_clone/problems_info"
	"log"
	"net/http"
	"fmt"
	"github.com/joho/godotenv"
)

func main() {
	if err:=godotenv.Load(); err!=nil{
		log.Fatal("Error loading .env file:", err)
	}

	conn:=db.Dbinit()
	if conn.Error!=nil{
		log.Fatal("Failed to connect to database:",conn.Error)
	}
	fmt.Println("Database connection successful")



	go problemsinfo.StartWorker("worker1")
	go problemsinfo.StartWorker("worker2")
	go problemsinfo.StartWorker("worker3")
	fmt.Println("3 Background workers started...")

	http.HandleFunc("/submit",problemsinfo.SubmitCode)
	fmt.Println("LeetVari backend running on port 8080...")
	if err := http.ListenAndServe(":8080", nil); err != nil {
		log.Fatal("Server crashed: ", err)
	}
	

}