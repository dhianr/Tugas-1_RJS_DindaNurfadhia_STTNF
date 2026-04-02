function App() {

  return (
    <>
    {/* Header */}
    <div className="container">
        <header className="d-flex flex-wrap align-items-center justify-content-center justify-content-md-between py-3 mb-4 border-bottom">
          <div className="col-md-3 mb-2 mb-md-0">
              <a href="/" className="d-inline-flex align-items-center link-body-emphasis text-decoration-none">
                <i className="fa-solid fa-book-open-reader fa-2xl" style={{color: "#3183e8"}}></i>
                <span className="ms-2 fs-4">BookStore</span>
              </a>
          </div>
          <ul className="nav col-12 col-md-auto mb-2 justify-content-center mb-md-0">
              <li><a href="#home" className="nav-link px-2">Home</a></li>
              <li><a href="#books" className="nav-link px-2">Books</a></li>
              <li><a href="#team" className="nav-link px-2">Team</a></li>
              <li><a href="#contact" className="nav-link px-2">Contact</a></li>
            </ul>
            <div className="col-md-3 text-end">
              <button type="button" className="btn btn-outline-primary me-2">Login</button>
              <button type="button" className="btn btn-primary">Register</button>
            </div>
        </header>
        
        {/* Main Content */}
        <div className="container my-5" id="home">
          <div className="row p-4 pb-0 pe-lg-0 pt-lg-5 align-items-center rounded-3 border shadow-lg">
            <div className="col-lg-7 p-3 p-lg-5 pt-lg-3">
              <h1 className="display-4 fw-bold lh-1 text-body-emphasis">Keajaiban Toko Kelontong Namiya</h1>
              <p className="lead">Tiga pencuri bersembunyi di toko kelontong tak berpenghuni setelah melakukan pencurian, sepucuk surat misterius mendadak diselipkan ke dalam toko melalui lubang surat. Surat yang berisi permintaan saran. Namun, surat aneh itu ternyata membawa mereka dalam petualangan melintasi waktu, menggantikan peran kakek pemilik toko kelontong yang menghabiskan tahun-tahun terakhirnya memberikan nasihat tulus kepada orang-orang yang meminta bantuan. Hanya untuk satu malam. Dan saat fajar menjelang, hidup ketiga sahabat itu tidak akan pernah sama lagi...</p>
              <div className="d-grid gap-2 d-md-flex justify-content-md-start mb-4 mb-lg-3">
                <button type="button" className="btn btn-primary btn-lg px-4 me-md-2 fw-bold">Beli Sekarang</button>
                <button type="button" className="btn btn-outline-secondary btn-lg px-4">Detail</button>
              </div>
            </div>
            <div className="col-lg-4 offset-lg-1 p-0 overflow-hidden shadow-lg rounded-3">
              <img className="rounded-lg-3" src="https://i.pinimg.com/1200x/f6/ff/bd/f6ffbdc554136f1694b45f16d980dee6.jpg" alt="" width="720"/>
            </div>
          </div>
        </div>

        {/* list produk */}
        <section className="py-5 text-center container" id="books">
          <div className="row py-lg-5">
            <div className="col-lg-6 col-md-8 mx-auto">
              <h1 className="fw-light">Buku Terlaris</h1>
              <p className="lead text-body-secondary">Buku dengan penjualan terlaris 2025</p>
              <p>
                <a href="#" className="btn btn-primary my-2 m-2">Lihat</a>
                <a href="#" className="btn btn-secondary my-2">Buku Lainnya</a>
              </p>
            </div>
          </div>
          <div className="album py-5 bg-body-tertiary">
            <div className="container">
              <div className="row row-cols-1 row-cols-sm-2 row-cols-md-3 g-3">
                <div className="col">
                  <div className="card shadow-sm">
                    <img src="https://cdn.gramedia.com/uploads/products/a-d-i2ia-n.jpg" alt="" className="card-img-top" width={100} height={425} />
                    <div className="card-body">
                      <h5 className="card-title">Di Tanah Lada</h5>
                      <p className="card-text">Ava tumbuh dalam kehidupan yang gelap, ia bertemu anak lelaki yang diam-diam membawa cahaya ke kehidupannya</p>
                      <div className="d-flex justify-content-between align-items-center">
                        <div className="btn-group">
                          <button type="button" className="btn btn-sm btn-outline-secondary me-2">Lihat</button>
                          <button type="button" className="btn btn-sm btn-outline-secondary">Tambah</button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="col">
                  <div className="card shadow-sm">
                    <img src="https://i.pinimg.com/1200x/14/f9/73/14f973e92cca4791bd9674bd6f0d8162.jpg" alt="" className="card-img-top" width={100} height={425} />
                    <div className="card-body">
                      <h5 className="card-title">Sisi Tergelap Surga</h5>
                      <p className="card-text">Sebuah kisah tentang mereka yang hidup di sisi tergelap surga bernama Jakarta — keras, jujur, dan nyata.</p>
                      <div className="d-flex justify-content-between align-items-center">
                        <div className="btn-group">
                          <button type="button" className="btn btn-sm btn-outline-secondary me-2">Lihat</button>
                          <button type="button" className="btn btn-sm btn-outline-secondary">Tambah</button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="col">
                  <div className="card shadow-sm">
                      <img src="https://i.pinimg.com/736x/c9/a1/81/c9a181eb9126453ffba825e45cc468db.jpg" alt="" className="card-img-top" width={100} height={425} />
                      <div className="card-body">
                        <h5 className="card-title">Seporsi Mie Ayam Sebelum Mati</h5>
                        <p className="card-text"> Setelah selama hidupnya ia tak pernah mampu melakukan hal-hal yang ia inginkan. seporsi mie ayam sebelum mati.</p>
                        <div className="d-flex justify-content-between align-items-center">
                          <div className="btn-group">
                            <button type="button" className="btn btn-sm btn-outline-secondary me-2">Lihat</button>
                            <button type="button" className="btn btn-sm btn-outline-secondary">Tambah</button>
                          </div>
                        </div>
                      </div>
                    </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Team Section */}
        <div className="container marketing" id="team">
          <div className="row mb-5">
            <h2 className="fw-normal text-center mb-5">Tim Kami</h2>
            <div className="col-lg-3 d-flex flex-column align-items-center  justify-content-center">
              <img src="https://i.pinimg.com/1200x/0e/05/66/0e0566f80aa8ce50187b3920f29254e8.jpg" alt="" className="img-fluid rounded-circle" width={150} height={150}/>
              <h4 className="fw-normal">Wonuu Attaki</h4>   
            </div>
            <div className="col-lg-3 d-flex flex-column align-items-center  justify-content-center">
              <img src="https://i.pinimg.com/736x/02/21/f0/0221f049864e4d49669bc699b801f352.jpg" alt="" className="rounded-circle" width={150} height={50}/>
              <h4 className="fw-normal">Choirul Seungcheol</h4>   
            </div>
            <div className="col-lg-3 d-flex flex-column align-items-center  justify-content-center">
              <img src="https://i.pinimg.com/736x/66/7b/f9/667bf906d6af6df374ab6ea37c72702f.jpg" alt="" className="img-fluid rounded-circle" width={150} height={150}/>
              <h4 className="fw-normal">Windah Batubara</h4>   
            </div>
            <div className="col-lg-3 d-flex flex-column align-items-center  justify-content-center">
              <img src="https://i.pinimg.com/736x/8a/48/87/8a48872000f38c2387a2b532383c5b30.jpg" alt="" className="img-fluid rounded-circle" width={150} height={150}/>
              <h4 className="fw-normal">Dika </h4>   
            </div>
          </div>
        </div>

        {/* Contact Section */}
        <div className="container px-4 py-5" id="contact">
          <div className="row row-cols-1 row-cols-md-2 align-items-md-center g-5 py-5">
            <div className="col d-flex flex-column align-items-start gap-2">
              <h2 className="fw-bold text-body-emphasis">Kontak Kami</h2>
              <p className="text-body-secondary">Ikuti Sosial Media kami agar tidak ketinggalan update koleksi buku terbaru!</p>
            </div>
            <div className="col">
              <div className="row row-cols-1 row-cols-sm-2 g-4">
                <div className="col d-flex flex-column gap-2">
                  <div className="feature-icon-small d-flex align-items-center">
                    <i className="fa-solid fa-envelope fa-2xl me-4" style={{color: "#3183e8"}}></i>
                    <div className="text-body-emphasis fs-5">
                      <h4 className="fw-semibold mb-0 text-body-emphasis">Email</h4>
                      <p className="text-body-secondary">bookstore@gmail.com</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="row row-cols-1 row-cols-sm-2 g-4">
                <div className="col d-flex flex-column gap-2">
                  <div className="feature-icon-small d-flex align-items-center">
                    <i className="fa-brands fa-square-instagram fa-2xl me-3" style={{color: "#3183e8"}}></i>
                    <div className="text-body-emphasis fs-5">
                      <h4 className="fw-semibold mb-0 text-body-emphasis">Instagram</h4>
                      <p className="text-body-secondary">@bookstore.id</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="row row-cols-1 row-cols-sm-2 g-4">
                <div className="col d-flex flex-column gap-2">
                  <div className="feature-icon-small d-flex align-items-center">
                    <i className="fa-brands fa-facebook fa-2xl me-3" style={{color: "#3183e8"}}></i>
                    <div className="text-body-emphasis fs-5">
                      <h4 className="fw-semibold mb-0 text-body-emphasis">Facebook</h4>
                      <p className="text-body-secondary">bookstore.id</p>
                    </div>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </div>

        {/* Footer */}
        <footer className="footer mt-auto py-3 bg-body-tertiary">
          <div className="container">
              <span className="text-body-secondary text-center d-block">&copy; 2026 bookstore. All rights reserved.</span>
          </div>
        </footer>
      </div>
    </>
  )
}

export default App
