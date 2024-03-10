import "./App.css";
import img2 from "./assets/img-2.jpg";
import img6 from "./assets/img-6.jpg";
import seaLowRes from "./assets/sea-lowres.jpg";

function App() {
    return (
        <>
            <main>
                <article>
                    <h1>
                        Lorem ipsum dolor, sit amet consectetur adipisicing elit. Aut,
                        cupiditate.
                    </h1>
                    <p>
                        Lorem ipsum dolor sit amet consectetur adipisicing elit. Ipsam odio
                        accusantium, sit quo amet ad suscipit animi pariatur perspiciatis.
                        Ipsam optio ad dolore provident quisquam qui voluptas voluptatem
                        natus magni est! Dolor, repellat.
                        <strong>Corporis</strong> laboriosam inventore optio corrupti vel
                        necessitatibus dolorem voluptatibus odit eaque fugiat, nostrum
                        labore reprehenderit odio id laborum alias aspernatur voluptate sunt
                        deleniti illum soluta libero illo dicta recusandae. Facere, modi?
                        Tenetur sapiente at error officia quisquam velit culpa perspiciatis
                        accusamus ducimus qui, quo dicta iste ipsa itaque, esse ipsam!
                        Voluptates porro sint dicta quaerat corrupti illo tempora nihil
                        ullam incidunt sed quo inventore, fugit dolorum? Molestias.
                    </p>
                    <img
                        src={seaLowRes}
                        alt="Lorem ipsum dolor sit amet, qui minim labore adipisicing minim sint cillum sint consectetur cupidatat."
                    />
                    <p>
                        Lorem ipsum dolor sit amet consectetur adipisicing elit. Unde,
                        incidunt eveniet ad aliquid nesciunt illo architecto eum, officia
                        sint temporibus molestiae, voluptate odio accusamus enim! Pariatur,
                        fugiat porro vitae voluptas impedit recusandae praesentium voluptate
                        hic veritatis corporis laudantium, minus laboriosam enim beatae
                        soluta ea perferendis adipisci totam! Eveniet aspernatur totam
                        tenetur eos velit dignissimos sapiente. Aperiam dolores rem eveniet
                        magnam vel quo? Adipisci magnam et, dolore voluptatum in facere
                        recusandae quia? Incidunt eligendi quo molestiae minus, quas
                        voluptatem asperiores itaque nisi doloribus, recusandae accusamus
                        quisquam voluptas. Delectus laboriosam ipsum harum hic excepturi
                        provident rem dolor nostrum dicta vel vitae dolorum quaerat beatae
                        ut, itaque numquam cum iure quo voluptas ex blanditiis earum, non
                        repellendus corrupti? Fugiat ullam, totam sit a illum blanditiis{" "}
                        <a href="#">link</a> beatae saepe nisi nihil odit quos quis delectus
                        qui veritatis unde quibusdam aut laborum. Aperiam unde deleniti illo
                        voluptatum perferendis dolore dignissimos debitis laboriosam!
                        Distinctio omnis minus corrupti.
                    </p>
                    <h1>
                        Lorem ipsum dolor sit amet, qui minim labore adipisicing minim sint
                        cillum sint consectetur cupidatat.
                    </h1>
                    <h2>Omnis ex sit nobis, ipsa iste laudantium placeat.</h2>
                    <img src={img2} alt="Lorem ipsum dolor sit amet." />
                    <p>
                        Lorem ipsum dolor sit, amet consectetur adipisicing elit. Tempore
                        vitae ea aspernatur molestias? Eligendi adipisci sint velit,
                        repudiandae eius illum quo quibusdam accusantium necessitatibus
                        deleniti, labore rerum, porro nihil quidem laudantium expedita
                        pariatur dolorem unde! Iste aspernatur, maxime reiciendis harum
                        consequuntur obcaecati dolorum, amet veniam minus molestiae,
                        voluptatum ratione exercitationem!
                    </p>
                    <h2>Consequatur adipisci fuga, culpa ut et mollitia ea itaque.</h2>
                    <p>
                        Lorem ipsum dolor, sit amet consectetur adipisicing elit. Maiores
                        sapiente rem consequatur minus officia doloribus possimus, quisquam
                        voluptate recusandae, vel repellendus veritatis, quas at culpa quos
                        sunt quis voluptatem pariatur! Lorem ipsum dolor sit amet
                        consectetur adipisicing elit. Libero nemo voluptatem doloremque
                        minima provident incidunt quibusdam? Dolor laboriosam earum ex qui
                        dignissimos! Id, ipsa! Quia sunt recusandae soluta accusamus
                        perspiciatis.
                    </p>
                    <ul>
                        <li>
                            Lorem ipsum dolor sit amet consectetur adipisicing elit.
                            Assumenda, dolor.
                        </li>
                        <li>Saepe distinctio facilis.</li>
                        <li>Iusto cum perferendis necessitatibus dolorum iure.</li>
                    </ul>
                    <p>
                        Lorem ipsum dolor sit amet consectetur adipisicing elit. Deserunt
                        minima repudiandae molestias consectetur natus! Beatae atque libero,
                        impedit minima ipsum in vero doloribus. Cum necessitatibus officia,
                        maiores libero suscipit non, voluptates nobis ab commodi itaque
                        consequatur quis? Consequatur iste fuga qui soluta quidem, assumenda
                        maxime facilis est facere maiores rerum, rem eius voluptatem
                        suscipit placeat hic? Quo nam omnis cum?
                    </p>
                    <form action="#" className="feedback__form" method="post">
                        <fieldset>
                            <label>Name: </label>
                            <input type="text" placeholder="Enter your full name" />
                            <label>Email: </label>
                            <input type="email" placeholder="Enter your email address" />
                            <label>Message: </label>
                            <textarea
                                name="message"
                                id="message"
                                placeholder="What's on your mind"
                            ></textarea>
                            <button>Send Message</button>
                        </fieldset>
                    </form>
                    <img src={img6} alt="Lorem ipsum dolor sit amet." />
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Soluta
                        autem perferendis odit nesciunt aliquid libero, nemo dolor qui
                        laudantium expedita, consectetur, facere quibusdam. Porro veritatis
                        odio similique doloremque molestias rerum aperiam ullam ea totam sed
                        ipsa expedita soluta minima tempore facilis aspernatur provident
                        perspiciatis nesciunt, maiores deserunt repudiandae. Illum,
                        veritatis!
                    </p>
                    <table className="data-table">
                        <thead>
                            <tr>
                                <th>Entry Header 1</th>
                                <th>Entry Header 2</th>
                                <th>Entry Header 3</th>
                                <th>Entry Header 4</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td>Entry First line 1</td>
                                <td>Entry First line 2</td>
                                <td>Entry First line 3</td>
                                <td>Entry First line 4</td>
                            </tr>
                            <tr>
                                <td>Entry Second line 1</td>
                                <td>Entry Second line 2</td>
                                <td>Entry Second line 3</td>
                                <td>Entry Second line 4</td>
                            </tr>
                            <tr>
                                <td>Entry Third line 1</td>
                                <td>Entry Third line 2</td>
                                <td>Entry Third line 3</td>
                                <td>Entry Third line 4</td>
                            </tr>
                        </tbody>
                    </table>
                    <p>
                        Lorem ipsum dolor sit, amet consectetur adipisicing elit.
                        Consequuntur quaerat fugiat rem veritatis odio dicta dolor est
                        mollitia aperiam pariatur, architecto quisquam ratione, aliquam vero
                        vel tempore. Cupiditate, quasi. Cupiditate, doloremque. Eveniet
                        aspernatur ab possimus ducimus iure accusantium sit fuga fugit
                        ratione earum? Neque aliquam possimus fugiat, inventore impedit
                        optio laudantium reiciendis dolor id. Incidunt rerum eveniet
                        necessitatibus eius doloribus! Eos tempora debitis sint autem esse,
                        consequatur inventore qui rem!
                    </p>
                </article>
            </main>
        </>
    );
}

export default App;
