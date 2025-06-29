"use client"

import { useState, useEffect, useRef } from "react"
import Modal from "react-modal"
import { Sparkle, Sparkles } from "lucide-react"
import "../shared/DashStyle.css"
const EmailValidator = require("email-validator")

const Modal_SendProfilsCollection = ({ isOpen, onClose, onSendEmail, collection, selectedProfils }) => {
  const [titleJointe, setTitleJointe] = useState(collection?.collectionName)
  const [recipients, setRecipients] = useState("")
  const [subject, setSubject] = useState("")
  const [content, setContent] = useState("")
  const [selectedProfile, setSelectedProfile] = useState([])
  const [isSparkledContenu, setIsSparkledContenu] = useState(false)
  const [isSparkledObjet, setIsSparkledObjet] = useState(false)
  const [isSparkledTitle, setIsSparkledTitle] = useState(false)
  const [isValidRecipients, setIsValidRecipients] = useState(true)
  const recipientsInputRef = useRef(null)

  useEffect(() => {
    if (isOpen) {
      // Reset form fields when modal opens
      setRecipients("")
      setSubject("")
      setContent("")
      setTitleJointe("")

      console.log("profils", selectedProfils)

      // Extract emails from selected collections
      const usersSet = new Set()
      const users = selectedProfils
        .flatMap((profile) => profile.users.map((user) => user.email))
        .filter((email) => {
          if (usersSet.has(email)) {
            return false
          } else {
            usersSet.add(email)
            return true
          }
        })

      console.log("users", users)
      setSelectedProfile(users)
    }
  }, [isOpen, selectedProfils])

  const handleSendEmail = () => {
    const trimmedRecipients = recipients
      .split(",")
      .map((email) => email.trim())
      .join(",")
    const emailData = {
      recipients: trimmedRecipients,
      subject,
      content,
      selectedProfile,
      titleJointe,
    }

    // Verify the validity of entred adresses
    const emails = trimmedRecipients.split(",").filter((email) => email)
    const isValid = emails.every((email) => EmailValidator.validate(email))
    setIsValidRecipients(isValid)

    if (!isValid || recipients.trim() === "") {
      setIsValidRecipients(false)
      recipientsInputRef.current.focus()
      return
    }

    console.log("Sending email with data:", emailData)
    onSendEmail(emailData)
    onClose()
  }

  const handleSparkleObjet = () => {
    setIsSparkledObjet((prevIsSparkled) => !prevIsSparkled)
    if (!isSparkledObjet) {
      setSubject("Teamwill DC - CVs des collaborateurs suggérés")
    } else {
      setSubject("")
    }
  }

  const handleSparkleContenu = () => {
    setIsSparkledContenu((prevIsSparkled) => !prevIsSparkled)
    if (!isSparkledContenu) {
      setContent(
        "Bonjour,\n\nCi-joint, veuillez trouver les CVs des collaborateurs sélectionnés pour le poste communiqués.\n\nCordialement.",
      )
    } else {
      setContent("")
    }
  }

  const handleSparkleTitle = () => {
    setIsSparkledTitle((prevIsSparkled) => !prevIsSparkled)
    if (!isSparkledTitle) {
      setTitleJointe(collection?.collectionName)
    } else {
      setTitleJointe("")
    }
  }

  const handleRecipientsChange = (e) => {
    const inputText = e.target.value
    if (inputText === "") {
      setIsValidRecipients(true)
    } else {
      const emails = inputText.split(",").map((email) => email.trim())
      const isValid = emails.every((email) => EmailValidator.validate(email))
      setIsValidRecipients(isValid)
    }
    setRecipients(inputText)
  }

  return (
    <Modal
      isOpen={isOpen}
      onRequestClose={onClose}
      contentLabel="Envoi une collection"
      style={{
        overlay: {
          backgroundColor: "rgba(0, 0, 0, 0.5)",
        },
        content: {
          width: "45%", // Reduced from 50% to 45%
          height: "fit-content", // Changed from auto to fit-content
          maxHeight: "70vh", // Reduced from 80vh to 70vh
          margin: "auto",
          border: "1px solid #ccc",
          borderRadius: "10px",
          padding: "15px", // Reduced from 20px
          paddingLeft: "30px", // Reduced from 50px
          paddingRight: "30px", // Reduced from 50px
          paddingBottom: "15px", // Reduced bottom padding
          overflow: "auto",
        },
      }}
    >
      <div className="flex justify-center items-center mb-3 text-gray-700">
        <h2 className="font-semibold text-sm text-gray-700/90">
          Envoi des CVs des collaborateurs des équipes sélectionnées :
        </h2>
        <h2 className="font-semibold text-sm text-greenTW ml-2">{collection?.collectionName}</h2>
      </div>

      <div className="w-full form-group text-sm text-gray-700 mb-2">
        <label htmlFor="recipients" className="text-xs font-medium">
          Destinataires :
        </label>
        <input
          ref={recipientsInputRef}
          type="text"
          id="recipients"
          value={recipients}
          onChange={handleRecipientsChange}
          className="mt-1 w-full rounded-md px-2 py-1.5 text-xs duration-150 delay-75 focus:ring ring-offset-1 ring-sushi-200 border border-neutral-300 outline-none"
          placeholder="Entrez les adresses e-mail : identifiant@domaine.extension , identifiant@domaine.extension , etc"
        />
        {!isValidRecipients ? (
          <p className="text-xs text-red-500 mt-1">
            * Veuillez saisir des adresses e-mail valides séparées par des virgules.
          </p>
        ) : (
          <p className="text-xs text-white mt-1 ">* Vos Adresses sont valides</p>
        )}
      </div>

      <div className="w-full form-group text-sm text-gray-700 mb-2">
        <div className="flex justify-between items-center text-gray-700 mb-1">
          <label htmlFor="subject" className="text-xs font-medium">
            Objet :
          </label>
          {isSparkledObjet ? (
            <Sparkle
              size={12}
              strokeWidth={1}
              className="mr-0 cursor-pointer text-gray-900 text-center transition-colors duration-200 hover:text-greenTW self-end"
              onClick={handleSparkleObjet}
            />
          ) : (
            <Sparkles
              size={12}
              strokeWidth={1}
              className="mr-0 cursor-pointer text-gray-900 text-center transition-colors duration-200 hover:text-greenTW self-end"
              onClick={handleSparkleObjet}
            />
          )}
        </div>
        <input
          type="text"
          id="subject"
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          className="w-full rounded-md px-2 py-1.5 text-xs duration-150 delay-75 focus:ring ring-offset-1 ring-sushi-200 border border-neutral-300 outline-none"
          placeholder="Entrez l'objet du courriel"
        />
      </div>

      <div className="w-full form-group text-sm text-gray-700 mb-2">
        <div className="flex justify-between items-center text-gray-700 mb-1">
          <label htmlFor="titrezip" className="text-xs font-medium">
            Titre de la pièce jointe (.zip) :
          </label>
          {isSparkledTitle ? (
            <Sparkle
              size={12}
              strokeWidth={1}
              className="mr-0 cursor-pointer text-gray-900 text-center transition-colors duration-200 hover:text-greenTW self-end"
              onClick={handleSparkleTitle}
            />
          ) : (
            <Sparkles
              size={12}
              strokeWidth={1}
              className="mr-0 cursor-pointer text-gray-900 text-center transition-colors duration-200 hover:text-greenTW self-end"
              onClick={handleSparkleTitle}
            />
          )}
        </div>
        <input
          type="text"
          id="titrezip"
          value={titleJointe}
          onChange={(e) => setTitleJointe(e.target.value)}
          className="w-full rounded-md px-2 py-1.5 text-xs duration-150 delay-75 focus:ring ring-offset-1 ring-sushi-200 border border-neutral-300 outline-none"
          placeholder="Entrez le titre de la pièce jointe (.zip)"
        />
      </div>

      <div className="w-full form-group text-sm text-gray-700 mb-3">
        <div className="flex justify-between items-center text-gray-700 mb-1">
          <label htmlFor="content" className="text-xs font-medium">
            Contenu du courriel :
          </label>
          {isSparkledContenu ? (
            <Sparkle
              size={12}
              strokeWidth={1}
              className="mr-0 cursor-pointer text-gray-900 text-center transition-colors duration-200 hover:text-greenTW self-end"
              onClick={handleSparkleContenu}
            />
          ) : (
            <Sparkles
              size={12}
              strokeWidth={1}
              className="mr-0 cursor-pointer text-gray-900 text-center transition-colors duration-200 hover:text-greenTW self-end"
              onClick={handleSparkleContenu}
            />
          )}
        </div>
        <textarea
          id="content"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          className="w-full rounded-md px-2 py-1.5 text-xs duration-150 delay-75 focus:ring ring-offset-1 ring-sushi-200 border border-neutral-300 outline-none"
          rows="4" // Reduced from 6 to 4
          placeholder="Entrez le contenu du courriel"
          style={{ whiteSpace: "pre-line" }}
        ></textarea>
      </div>

      <div className="flex justify-end gap-3">
        <button
          className="py-1.5 px-4 text-xs disabled:opacity-60 space-x-2 disabled:cursor-not-allowed enabled:hover:-translate-y-1 duration-200 delay-75 enabled:hover:shadow-lg will-change-transform border-2 border-sushi-500 rounded-md text-sushi-500 flex items-center justify-center"
          onClick={onClose}
        >
          Annuler
        </button>
        <button
          className="py-1.5 px-4 text-xs disabled:opacity-60 space-x-2 disabled:cursor-not-allowed enabled:hover:-translate-y-1 duration-200 delay-75 enabled:hover:shadow-lg will-change-transform enabled:hover:shadow-sushi-500/70 bg-sushi-500 rounded-md text-white flex items-center justify-center"
          onClick={handleSendEmail}
        >
          Envoyer
        </button>
      </div>
    </Modal>
  )
}

export default Modal_SendProfilsCollection
