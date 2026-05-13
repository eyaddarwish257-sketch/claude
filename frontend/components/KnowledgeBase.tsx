import { useState } from 'react'
import { motion } from 'framer-motion'
import { Upload, FileText, Plus } from 'lucide-react'

export function KnowledgeBase() {
  const [documents, setDocuments] = useState([
    { id: '1', title: 'Product FAQ', content: 'Common questions about our product' },
    { id: '2', title: 'Getting Started Guide', content: 'How to set up and configure' },
  ])

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    const reader = new FileReader()
    reader.onload = async (event) => {
      const content = event.target?.result as string
      const newDoc = {
        id: Date.now().toString(),
        title: file.name,
        content
      }
      setDocuments(prev => [...prev, newDoc])
    }
    reader.readAsText(file)
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-foreground">Knowledge Base</h2>
        <button className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:opacity-90 transition-opacity">
          <Plus className="w-4 h-4" />
          Add FAQ
        </button>
      </div>

      <div className="bg-card border border-border rounded-xl p-6 mb-6">
        <h3 className="text-lg font-semibold text-foreground mb-4">Upload Documents</h3>
        <label className="flex items-center justify-center w-full h-32 border-2 border-dashed border-border rounded-lg cursor-pointer hover:bg-background transition-colors">
          <div className="text-center">
            <Upload className="w-8 h-8 text-muted-foreground mx-auto mb-2" />
            <p className="text-sm text-muted-foreground">Click to upload documents</p>
          </div>
          <input
            type="file"
            className="hidden"
            onChange={handleUpload}
            accept=".txt,.pdf,.doc,.docx"
          />
        </label>
      </div>

      <div className="space-y-4">
        {documents.map((doc) => (
          <motion.div
            key={doc.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-card border border-border rounded-xl p-6"
          >
            <div className="flex items-start gap-4">
              <FileText className="w-5 h-5 text-muted-foreground mt-1" />
              <div className="flex-1">
                <h4 className="font-medium text-foreground">{doc.title}</h4>
                <p className="text-sm text-muted-foreground mt-1 line-clamp-2">{doc.content}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
