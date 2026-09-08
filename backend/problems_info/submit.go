package problemsinfo

import (
	"backend_clone/engine"
	"encoding/json"
	"net/http"
	"backend_clone/db"
)

type SubmitRequest struct {
	Code   string             `json:"code"`
	Id     int                `json:"id"`
	Result chan engine.Result `json:"-"`
}

var JOB_Channel = make(chan SubmitRequest, 100)

func SubmitCode(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "Method not allowed", http.StatusMethodNotAllowed)
		return
	}

	var req SubmitRequest

	if err := json.NewDecoder(r.Body).Decode(&req); err != nil {
		http.Error(w, "Invalid request", http.StatusBadRequest)
		return
	}

	req.Result = make(chan engine.Result, 1)
	JOB_Channel <- req

	response := <-req.Result

	w.Header().Set("Content-Type", "application/json")
	w.WriteHeader(http.StatusOK)
	json.NewEncoder(w).Encode(response)
}

func StartWorker(workerName string) {
	for job := range JOB_Channel {

		tb := get_testbench(job.Id)
		result := engine.Evaluate(job.Code, tb, workerName)
		job.Result <- result

	}
}

func get_testbench(id int) string {

	var testbench string

	query:="SELECT testbench FROM Problems WHERE id=$1"
	err:=db.DB.QueryRow(query,id).Scan(&testbench)
	if err!=nil{
		return ""
	}
	return testbench
}
