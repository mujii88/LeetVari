package main

import (
	"backend_clone/db"
	"backend_clone/problems_info"
	"log"
	"net/http"
)

func main() {
	conn:=db.Dbinit()

	go problemsinfo.StartWorker("worker1")
	go problemsinfo.StartWorker("worker2")
	go problemsinfo.StartWorker("worker3")

	http.HandleFunc("/submit",problemsinfo.SubmitCode)
	

	if conn.Error!=nil{
		log.Fatal("Failed to connect to database:",conn.Error)
	}
	

}