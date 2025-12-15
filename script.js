fetch('./data.json')
    .then(res => res.json())
    .then(data => afficherRecettes(data))
    .catch(err => console.error(err))


function afficherRecettes(tabRecettes) {

    //je recherche dans le tableau d'ingredient

    tabRecettes.forEach(recette => {


        // avant de construire la carte je reconstruit les li pour les ingredients : 

        let liingredients = ""

        //pour tout les ingredients

        recette.ingredients.forEach(ing => {
            liingredients += `<li>${ing.quantite} ${ing.unite} ${ing.aliment} </li>`
            console.log(liingredients)
        }
        )


        let liEtapes = ""

        //pour tout les ingredients

        recette.etapes.forEach(etp => {
            liEtapes += `<li>${etp.numeroEtape} ${etp.descEtape} </li>`
            console.log(liEtapes)
        }
        )


        document.getElementById("mesrecettes").innerHTML +=

            `<section class="container-1000 padding-30">

            <!-- Grande div -->
            <div class="card">
                <div>
                    <h2>${recette.nom}</h2>
                    <div>
                        <a href=""></a> <i></i>
                        <a href=""></a> <i></i>
                    </div>
                </div>

                <div class="flex space-between">



                    <!-- 1ere div  -->
                    <div class="w-25">
                        <div> <img class="w-75" src="${recette.img[0]}" alt="">
                            <p> ${recette.nom} </p>
                        </div>
                        <div> <img class="w-25" src="${recette.img[1]}" alt=""> <img class="w-25" src="${recette.img[2]}" alt=""> <img class="w-25" src="${recette.img[3]}" alt=""> </div>

                    </div>
                    <!-- 2eme div -->
                    <div class="w-25">
                        <div class="flex space-between">
                            <div>
                                <img src="" alt="">
                                <p>${recette.portions}</p>
                            </div>

                            <div>
                                <img src="" alt="">
                                <p>${recette.tempPreparation}</p>
                            </div>

                            <div>
                                <img src="" alt="">
                                <p>${recette.tempCuisson}</p>
                            </div>

                        </div>

                        <div>
                            <h3 class="color-text">Details</h3>
                            <p>${recette.desc}</p>
                        </div>

                        <div>
                            <h3 class="color-text">Ingredients</h3>
                            <ul>
                                ${liingredients}
                            </ul>
                        </div>

                    </div>

                    <!-- 3eme div -->
                    <div class="w-33"
                    >

                        <div>
                            <h3>Étapes</h3>
                            <ul>
                               ${liEtapes}
                            </ul>
                        </div>

                    </div>
                </div>

            </div>

        </section>`
    })
}
