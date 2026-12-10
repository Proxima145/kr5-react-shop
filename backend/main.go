package main

import (
	"bytes"
	"crypto/rand"
	"encoding/hex"
	"encoding/json"
	"errors"
	"io"
	"log"
	"net/http"
	"os"
	"path"
	"regexp"
	"strconv"
	"strings"
	"time"
	"unicode/utf8"
)

type product struct {
	ID          int    `json:"id"`
	Category    string `json:"category"`
	IsAvailable bool   `json:"isAvailable"`
	details     json.RawMessage
}

type orderInput struct {
	Name    string      `json:"name"`
	Email   string      `json:"email"`
	Phone   string      `json:"phone"`
	Product string      `json:"product"`
	Comment string      `json:"comment"`
	Consent bool        `json:"consent"`
	Cart    map[int]int `json:"cart"`
}

var (
	namePattern  = regexp.MustCompile(`^\p{L}[\p{L}\p{M} .'-]{1,79}$`)
	emailPattern = regexp.MustCompile(`^[^\s@]+@[^\s@]+\.[^\s@]+$`)
	phonePattern = regexp.MustCompile(`^[+0-9\s()-]+$`)
	phoneDigits  = regexp.MustCompile(`^[78][0-9]{10}$`)
	nonDigits    = regexp.MustCompile(`[^0-9]`)
)

func writeJSON(w http.ResponseWriter, status int, body any) {
	w.Header().Set("Content-Type", "application/json; charset=utf-8")
	w.Header().Set("Cache-Control", "no-store")
	w.WriteHeader(status)
	if err := json.NewEncoder(w).Encode(body); err != nil {
		log.Printf("write response: %v", err)
	}
}

// listProducts returns the same catalog used by the standalone frontend.
func listProducts(w http.ResponseWriter, _ *http.Request, catalog json.RawMessage) {
	writeJSON(w, http.StatusOK, catalog)
}

func getProductByID(w http.ResponseWriter, r *http.Request, products map[int]product) {
	value := r.PathValue("id")
	id, err := strconv.Atoi(value)
	item, exists := products[id]
	if err != nil || id <= 0 || strconv.Itoa(id) != value || !exists {
		writeJSON(w, http.StatusNotFound, map[string]string{"error": "Товар не найден."})
		return
	}
	writeJSON(w, http.StatusOK, item.details)
}

func productMethodNotAllowed(w http.ResponseWriter, _ *http.Request) {
	w.Header().Set("Allow", "GET, HEAD")
	writeJSON(w, http.StatusMethodNotAllowed, map[string]string{"error": "Метод не поддерживается."})
}

// acceptOrder validates the request and returns a reference for the demo.
func acceptOrder(w http.ResponseWriter, r *http.Request, products map[int]product) {
	var input orderInput
	decoder := json.NewDecoder(http.MaxBytesReader(w, r.Body, 8192))
	decoder.DisallowUnknownFields()
	if err := decoder.Decode(&input); err != nil || !errors.Is(decoder.Decode(new(json.RawMessage)), io.EOF) {
		writeJSON(w, http.StatusBadRequest, map[string]string{"error": "Некорректный запрос."})
		return
	}

	fields := map[string]string{}
	if !namePattern.MatchString(strings.TrimSpace(input.Name)) {
		fields["name"] = "Введи имя, минимум две буквы."
	}
	email := strings.TrimSpace(input.Email)
	if len(email) > 254 || !emailPattern.MatchString(email) {
		fields["email"] = "Проверь адрес электронной почты."
	}
	phone := strings.TrimSpace(input.Phone)
	if len(phone) > 24 || !phonePattern.MatchString(phone) || !phoneDigits.MatchString(nonDigits.ReplaceAllString(phone, "")) {
		fields["phone"] = "Укажи российский номер из 11 цифр."
	}
	if !input.Consent {
		fields["consent"] = "Подтверди согласие."
	}
	if utf8.RuneCountInString(input.Comment) > 500 {
		fields["comment"] = "Сократи комментарий до 500 символов."
	}
	switch input.Product {
	case "cart":
		if len(input.Cart) == 0 {
			fields["product"] = "Добавь в корзину хотя бы одно изделие."
		}
		for id, quantity := range input.Cart {
			if item := products[id]; !item.IsAvailable || quantity < 1 || quantity > 99 {
				fields["product"] = "Проверь наличие и количество изделий в корзине."
				break
			}
		}
	case "custom":
	default:
		id, err := strconv.Atoi(input.Product)
		if _, exists := products[id]; err != nil || !exists {
			fields["product"] = "Выбери изделие или тему."
		}
	}
	if len(fields) > 0 {
		writeJSON(w, http.StatusUnprocessableEntity, map[string]any{"fields": fields})
		return
	}

	var reference [8]byte
	if _, err := rand.Read(reference[:]); err != nil {
		writeJSON(w, http.StatusInternalServerError, map[string]string{"error": "Не удалось принять заявку."})
		return
	}
	writeJSON(w, http.StatusCreated, map[string]string{"reference": "SLOY-" + strings.ToUpper(hex.EncodeToString(reference[:]))})
}

func main() {
	catalog, err := os.ReadFile("public/products.json")
	if err != nil {
		log.Fatal(err)
	}
	var entries []json.RawMessage
	if err := json.Unmarshal(catalog, &entries); err != nil {
		log.Fatal(err)
	}
	products := make(map[int]product, len(entries))
	pageStatuses := map[string]int{
		"/": http.StatusOK, "/catalog": http.StatusOK, "/cart": http.StatusOK,
		"/compare": http.StatusOK, "/favorites": http.StatusOK, "/order": http.StatusOK,
	}
	for _, details := range entries {
		var entry product
		if err := json.Unmarshal(details, &entry); err != nil {
			log.Fatal(err)
		}
		entry.details = details
		products[entry.ID] = entry
		pageStatuses["/catalog/"+strconv.Itoa(entry.ID)] = http.StatusOK
		pageStatuses["/catalog/category/"+entry.Category] = http.StatusOK
	}
	index, err := os.ReadFile("dist/index.html")
	if err != nil {
		log.Fatal("Сначала выполни npm run build -- --mode go: ", err)
	}

	mux := http.NewServeMux()
	mux.HandleFunc("GET /api/products", func(w http.ResponseWriter, r *http.Request) {
		listProducts(w, r, catalog)
	})
	mux.HandleFunc("GET /api/products/{id}", func(w http.ResponseWriter, r *http.Request) {
		getProductByID(w, r, products)
	})
	mux.HandleFunc("/api/products", productMethodNotAllowed)
	mux.HandleFunc("/api/products/{id}", productMethodNotAllowed)
	mux.HandleFunc("POST /api/orders", func(w http.ResponseWriter, r *http.Request) {
		acceptOrder(w, r, products)
	})
	mux.HandleFunc("/api/", func(w http.ResponseWriter, r *http.Request) {
		switch r.URL.Path {
		case "/api/orders":
			w.Header().Set("Allow", "POST")
		default:
			writeJSON(w, http.StatusNotFound, map[string]string{"error": "Маршрут не найден."})
			return
		}
		writeJSON(w, http.StatusMethodNotAllowed, map[string]string{"error": "Метод не поддерживается."})
	})

	files := http.FileServer(http.Dir("dist"))
	mux.HandleFunc("/", func(w http.ResponseWriter, r *http.Request) {
		if r.Method != http.MethodGet && r.Method != http.MethodHead {
			w.Header().Set("Allow", "GET, HEAD")
			http.Error(w, "Метод не поддерживается.", http.StatusMethodNotAllowed)
			return
		}
		if path.Ext(r.URL.Path) != "" && !strings.HasPrefix(r.URL.Path, "/catalog/") {
			files.ServeHTTP(w, r)
			return
		}
		page := strings.TrimSuffix(r.URL.Path, "/")
		if page == "" {
			page = "/"
		}
		status := pageStatuses[page]
		if status == 0 {
			status = http.StatusNotFound
		}
		if (page != "/" && !strings.HasPrefix(page, "/catalog")) || status == http.StatusNotFound {
			w.Header().Set("X-Robots-Tag", "noindex, follow")
		}
		if status == http.StatusNotFound {
			w.Header().Set("Content-Type", "text/html; charset=utf-8")
			w.WriteHeader(status)
			if r.Method != http.MethodHead {
				_, _ = w.Write(index)
			}
			return
		}
		http.ServeContent(w, r, "index.html", time.Time{}, bytes.NewReader(index))
	})
	port := os.Getenv("PORT")
	if port == "" {
		port = "8080"
	}
	server := &http.Server{Addr: "127.0.0.1:" + port, Handler: mux, ReadHeaderTimeout: 5 * time.Second,
		ReadTimeout: 15 * time.Second, WriteTimeout: 15 * time.Second, IdleTimeout: 60 * time.Second}
	log.Printf("Слой: http://%s", server.Addr)
	log.Fatal(server.ListenAndServe())
}
