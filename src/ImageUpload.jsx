import { useState } from "react";
import { getDownloadURL, ref, uploadBytes, getStorage } from "firebase/storage";
import { storage } from "./firebase"

export default function ImageUpload() {

    const [file, setFile] = useState(null)
    const [imageUrl, setImageUrl] = useState('')
    const [loading, setLoading] = useState(false)

    const handleFileChange = (e) => {
        if (e.target.files[0]) {
            setFile(e.target.files[0])
        }
    }

    const HandleUplaod = async (e) => {
        e.preventDefault()
        if (!file) {
            alert("Please insert image file")
            return
        }
        setLoading(true)
        try {

            const storageRef = ref(storage, `image/${Date.now()}_${file.name}`)
            await uploadBytes(storageRef, file)
            const url = await getDownloadURL(storageRef)


            setFile(null)
            setImageUrl(url)
            e.target.reset()

        } catch (err) {
            console.error(err)
        }
    }

    return (
        <>
            <h2>Image Upload</h2>
            <form onSubmit={HandleUplaod}>
                <input
                    placeholder="Enter Image file"
                    type="file"
                    disabled={loading}
                    onChange={handleFileChange}
                    accept="image/*" />

                <button type="submit" disabled={loading || !file}>
                    {loading ? "Uploading" : "Upload Image"}
                </button>
            </form>

            {imageUrl && (
                <div>
                    <p>Your image:</p>
                    <img src={imageUrl} alt="Uploaded preview" />
                </div>
            )}

        </>
    )
}