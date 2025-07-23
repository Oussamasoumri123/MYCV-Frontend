import { createSlice } from "@reduxjs/toolkit";

const profileSlice = createSlice({
  name: "profile",
  initialState: {
    hasProfil: false,
    cvLanguage: "fr", // can be "fr" or "eng"
    _id: null,
    user: {
      _id: null,
      prenom: "",
      nom: "",
      pays: "",
      telephone: null,
      email: "",
    },
    poste: null,
    experienceYears: null,
    images: null,
    langues: { FR: false, IT: false, EN: false, DE: false, ES: false },
    formations: [{ type: "", libelle: "" }],
    formations_en: [{ type: "", libelle: "" }],
    expMetiers: [],
    expLogicielles: [],
    expTechniques: [],
    competences: [],
    expSignificatives: [],
    expSignificatives_en: [],
    grade: null,
    metier: null
  },
  reducers: {
    getProfil(state, action) {
      let profil = action.payload;
      state.hasProfil = true;
      state.cvLanguage = profil.cvLanguage || "fr";
      // state.isChecking = false;
      state._id = profil._id;
      state.user = profil.user;
      state.poste = profil.poste || null;
      state.experienceYears = profil.experienceYears
      state.images = profil.images;
      state.langues = typeof profil.langues === "string" ? JSON.parse(profil.langues) : profil.langues;
      state.formations = profil.formations;
      state.formations_en = profil.formations_en;
      state.expMetiers = profil.expMetiers;
      state.expLogicielles = profil.expLogicielles;
      state.expTechniques = profil.expTechniques;
      state.competences = profil.competences;
      state.grade = profil.grade;
      state.metier = profil.metier;
      if (profil.expSignificatives) {
        state.expSignificatives = profil.expSignificatives.map((experience) => ({
          ...experience,
          expperiode: {
            from: new Date(
              experience.expperiode.from
            ),
            to: experience.expperiode.to === "current" ? "current" : new Date(experience.expperiode.to)
          },
          projets: experience.projets.map((project) => ({
            ...project,
            pjtperiode: {
              from: new Date(project.pjtperiode.from),
              to: project.pjtperiode.to === "current" ? "current" : new Date(project.pjtperiode.to)
            }
          }))
        }))
      };
      if (profil.expSignificatives_en) {
        state.expSignificatives_en = profil.expSignificatives_en.map((experience) => ({
          ...experience,
          expperiode: {
            from: new Date(experience.expperiode.from),
            to: experience.expperiode.to === "current" ? "current" : new Date(experience.expperiode.to),
          },
          projets: experience.projets.map((project) => ({
            ...project,
            pjtperiode: {
              from: new Date(project.pjtperiode.from),
              to: project.pjtperiode.to === "current" ? "current" : new Date(project.pjtperiode.to),
            },
          })),
        }));
      }
    },
    updateCvLanguage(state, action) {
        state.cvLanguage = action.payload.value
    },
    updateUser(state, action) {
      let user = action.payload.user;
      state.user._id = user._id;
      state.user.prenom = user.prenom;
      state.user.nom = user.nom;
      state.user.pays = user.pays;
      state.user.telephone = user.telephone;
      state.user.email = user.email;
    },
    updatePoste(state, action) {
      state.poste = action.payload;
      state.competences = []
      state.expMetiers = []
      state.expLogicielles = []
      state.expTechniques = []
    },
    updateExperienceYears(state, action) {
      state.experienceYears = action.payload;
    },
    updateDescription(state, action) {
      state.description = action.payload.value;
    },
    updateImage(state, action) {
      state.images = action.payload.value;
    },
    updateLangue(state, action) {
      state.langues[action.payload.name] = action.payload.value;
    },
    addFormation(state, action) {
      const { language } = action.payload;
      if (language === "fr") {
        state.formations.push({ type: "", libelle: "" }); // Add to French formations
      } else if (language === "eng") {
        state.formations_en.push({ type: "", libelle: "" }); // Add to English formations
      }
    },
    deleteFormation(state, action) {
      const { index, language } = action.payload;
      if (language === "fr") {
        state.formations.splice(index, 1); // Remove from French formations
      } else if (language === "eng") {
        state.formations_en.splice(index, 1); // Remove from English formations
      }
    },
    updateFormationsType(state, action) {
      const { index, value, language } = action.payload;
      if (language === "fr") {
        state.formations[index].type = value; // Update French formation type
      } else if (language === "eng") {
        state.formations_en[index].type = value; // Update English formation type
      }
    },
    updateFormations(state, action) {
      const { index, value, language } = action.payload;
      if (language === "fr") {
        state.formations[index].libelle = value; // Update French formation libelle
      } else if (language === "eng") {
        state.formations_en[index].libelle = value; // Update English formation libelle
      }
    },

    addCompetence(state, action) {
      state.competences = [...state.competences, action.payload]
    },
    updateCompetence(state, action) {
      state.competences[action.payload.index] = action.payload.value;
    },
    deleteCompetence(state, action) {
      let index = action.payload.index;
      state.competences.splice(index, 1);
    },
    addExpMetier(state, action) {
      state.expMetiers.push(action.payload);
    },
    updateExpMetier(state, action) {
      state.expMetiers[action.payload.index] = action.payload.value;
    },
    deleteExpMetier(state, action) {
      let index = action.payload.index;
      state.expMetiers.splice(index, 1);
    },
    addExpLog(state, action) {
      state.expLogicielles.push(action.payload);
    },
    updateExpLog(state, action) {
      state.expLogicielles[action.payload.index] = action.payload.value;
    },
    deleteExpLog(state, action) {
      let index = action.payload.index;
      state.expLogicielles.splice(index, 1);
    },
    addExpTec(state, action) {
      state.expTechniques.push(action.payload);
    },
    updateExpTec(state, action) {
      state.expTechniques[action.payload.index] = action.payload.value;
    },
    deleteExpTec(state, action) {
      let index = action.payload.index;
      state.expTechniques.splice(index, 1);
    },
    addExpSig(state) {
      const targetField =
        state.cvLanguage === "fr"
          ? "expSignificatives"
          : "expSignificatives_en";

      state[targetField].push({
        employeur: "",
        expperiode: { from: null, to: null },
        expposte: "",
        projets: [
          {
            client: "",
            pjtperiode: { from: null, to: null },
            contexte: "",
            taches: [""],
          },
        ],
      });
    },
    updateDateExpSignificative(state, action) {
      const targetField =
        state.cvLanguage === "fr"
          ? "expSignificatives"
          : "expSignificatives_en";

      const targetExp = state[targetField][action.payload.index];
      if (action.payload.value === "current") {
        targetExp.expperiode[action.payload.name] = "current";
        return;
      }
      targetExp.expperiode[action.payload.name] = new Date(action.payload.value);
    },
    updateExpSignificative(state, action) {
      const targetField =
        state.cvLanguage === "fr"
          ? "expSignificatives"
          : "expSignificatives_en";

      state[targetField][action.payload.index][action.payload.name] =
        action.payload.value;
    },
    deleteExpSig(state, action) {
      const targetField =
        state.cvLanguage === "fr"
          ? "expSignificatives"
          : "expSignificatives_en";

      state[targetField].splice(action.payload.index, 1);
    },
    addProjet(state, action) {
      const targetField =
        state.cvLanguage === "fr"
          ? "expSignificatives"
          : "expSignificatives_en";

      const projets = state[targetField][action.payload.index].projets;
      projets.push({
        client: "",
        pjtperiode: { from: null, to: null },
        contexte: "",
        taches: [""],
      });
    },
    updateDateProjet(state, action) {
      const targetField =
        state.cvLanguage === "fr"
          ? "expSignificatives"
          : "expSignificatives_en";

      const exp = state[targetField][action.payload.exp];
      const prj = exp.projets[action.payload.index];
      if (action.payload.value === "current") {
        prj.pjtperiode[action.payload.name] = "current";
        return;
      }
      prj.pjtperiode[action.payload.name] = new Date(action.payload.value);
    },
    updateProjet(state, action) {
      const targetField =
        state.cvLanguage === "fr"
          ? "expSignificatives"
          : "expSignificatives_en";

      const exp = state[targetField][action.payload.exp];
      const prj = exp.projets[action.payload.index];
      prj[action.payload.name] = action.payload.value;
    },
    deleteProjet(state, action) {
      const targetField =
        state.cvLanguage === "fr"
          ? "expSignificatives"
          : "expSignificatives_en";

      const projets = state[targetField][action.payload.exp].projets;
      projets.splice(action.payload.index, 1);
    },
    addTache(state, action) {
      const targetField =
        state.cvLanguage === "fr"
          ? "expSignificatives"
          : "expSignificatives_en";

      const projets = state[targetField][action.payload.exp].projets;
      const taches = projets[action.payload.prj].taches;
      taches.push("");
    },
    updateTache(state, action) {
      const targetField =
        state.cvLanguage === "fr"
          ? "expSignificatives"
          : "expSignificatives_en";

      const exp = state[targetField][action.payload.exp];
      const prj = exp.projets[action.payload.prj];
      const taches = prj.taches;
      taches[action.payload.index] = action.payload.value;
    },
    deleteTache(state, action) {
      const targetField =
        state.cvLanguage === "fr"
          ? "expSignificatives"
          : "expSignificatives_en";

      const projets = state[targetField][action.payload.exp].projets;
      const taches = projets[action.payload.prj].taches;
      taches.splice(action.payload.index, 1);
    },
    
    resetProfil(state, action) {
      state.hasProfil = false
        state.cvLanguage = "fr"
      state._id = null
      state.user = {
        _id: null,
        prenom: "",
        nom: "",
        pays: "",
        telephone: null,
        email: "",
      }
      state.poste = null
      state.experienceYears = null
      state.images = null
      state.langues = { FR: false, IT: false, EN: false, DE: false, ES: false }
      state.formations = [{ type: "", libelle: "" }]
      state.expMetiers = []
      state.expLogicielles = []
      state.expTechniques = []
      state.competences = []
      state.expSignificatives = []
      state.grade = null
      state.metier = null

    },
    updateGrade(state, action) {
      state.grade = action.payload.grade
    },
    updateMetier(state, action) {
      state.metier = action.payload.metier
    }
  },
});

export const profileActions = profileSlice.actions;
export default profileSlice;