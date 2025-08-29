"use client"

import type React from "react"
import { useEffect } from "react"
import { useEditor, EditorContent } from "@tiptap/react"
import StarterKit from "@tiptap/starter-kit"
import Underline from "@tiptap/extension-underline"
import Link from "@tiptap/extension-link"
import Placeholder from "@tiptap/extension-placeholder"
import Image from "@tiptap/extension-image"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

type RichTextValue = {
  html: string
  json: unknown
}

export type RichTextEditorProps = {
  className?: string
  initialHTML?: string
  initialJSON?: unknown
  placeholder?: string
  onChange?: (value: RichTextValue) => void
}

export default function RichTextEditor({
  className,
  initialHTML,
  initialJSON,
  placeholder = "Write your story…",
  onChange,
}: RichTextEditorProps) {
  const editor = useEditor({
    extensions: [
      StarterKit.configure({
        heading: { levels: [2, 3, 4] },
      }),
      Underline,
      Link.configure({
        openOnClick: true,
        autolink: true,
        linkOnPaste: true,
      }),
      Image.configure({ allowBase64: true }),
      Placeholder.configure({ placeholder }),
    ],
    content: initialJSON || initialHTML || "",
    immediatelyRender: false,
    onUpdate: ({ editor }) => {
      const html = editor.getHTML()
      const json = editor.getJSON()
      onChange?.({ html, json })
    },
    editorProps: {
      attributes: {
        class: "prose prose-stone dark:prose-invert max-w-none focus:outline-none min-h-[200px] px-3 py-2",
      },
    },
  })

  useEffect(() => {
    if (editor && onChange) {
      onChange({ html: editor.getHTML(), json: editor.getJSON() })
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [editor])

  if (!editor) return null

  const toggle = (cmd: () => void) => () => cmd()

  return (
    <div className={cn("border rounded-md bg-background", className)}>
      <div className="flex flex-wrap items-center gap-1 border-b p-2">
        <ToolbarButton
          label="B"
          aria="Toggle bold"
          isActive={editor.isActive("bold")}
          onClick={toggle(() => editor.chain().focus().toggleBold().run())}
        />
        <ToolbarButton
          label={<span className="italic">I</span>}
          aria="Toggle italic"
          isActive={editor.isActive("italic")}
          onClick={toggle(() => editor.chain().focus().toggleItalic().run())}
        />
        <ToolbarButton
          label={<span className="underline">U</span>}
          aria="Toggle underline"
          isActive={editor.isActive("underline")}
          onClick={toggle(() => editor.chain().focus().toggleUnderline().run())}
        />
        <Divider />
        <ToolbarButton
          label="H2"
          aria="Toggle heading 2"
          isActive={editor.isActive("heading", { level: 2 })}
          onClick={toggle(() => editor.chain().focus().toggleHeading({ level: 2 }).run())}
        />
        <ToolbarButton
          label="H3"
          aria="Toggle heading 3"
          isActive={editor.isActive("heading", { level: 3 })}
          onClick={toggle(() => editor.chain().focus().toggleHeading({ level: 3 }).run())}
        />
        <ToolbarButton
          label="H4"
          aria="Toggle heading 4"
          isActive={editor.isActive("heading", { level: 4 })}
          onClick={toggle(() => editor.chain().focus().toggleHeading({ level: 4 }).run())}
        />
        <Divider />
        <ToolbarButton
          label="• List"
          aria="Toggle bullet list"
          isActive={editor.isActive("bulletList")}
          onClick={toggle(() => editor.chain().focus().toggleBulletList().run())}
        />
        <ToolbarButton
          label="1. List"
          aria="Toggle ordered list"
          isActive={editor.isActive("orderedList")}
          onClick={toggle(() => editor.chain().focus().toggleOrderedList().run())}
        />
        <ToolbarButton
          label="Quote"
          aria="Toggle blockquote"
          isActive={editor.isActive("blockquote")}
          onClick={toggle(() => editor.chain().focus().toggleBlockquote().run())}
        />
        <ToolbarButton
          label="Code"
          aria="Toggle code block"
          isActive={editor.isActive("codeBlock")}
          onClick={toggle(() => editor.chain().focus().toggleCodeBlock().run())}
        />
        <Divider />
        <Button
          variant="ghost"
          size="sm"
          aria-label="Insert link"
          onClick={() => {
            const url = window.prompt("Enter URL")
            if (!url) return
            editor.chain().focus().extendMarkRange("link").setLink({ href: url }).run()
          }}
        >
          Link
        </Button>
        <Button
          variant="ghost"
          size="sm"
          aria-label="Insert image"
          onClick={() => {
            const url = window.prompt("Enter image URL")
            if (!url) return
            editor.chain().focus().setImage({ src: url, alt: "Image" }).run()
          }}
        >
          Image
        </Button>
        <Divider />
        <Button
          variant="ghost"
          size="sm"
          aria-label="Clear formatting"
          onClick={() => editor.chain().focus().unsetAllMarks().clearNodes().run()}
        >
          Clear
        </Button>
      </div>
      <EditorContent editor={editor} />
    </div>
  )
}

function Divider() {
  return <div className="mx-1 h-5 w-px bg-border" aria-hidden />
}

function ToolbarButton({
  label,
  aria,
  isActive,
  onClick,
}: {
  label: React.ReactNode
  aria: string
  isActive?: boolean
  onClick?: () => void
}) {
  return (
    <Button type="button" variant={isActive ? "secondary" : "ghost"} size="sm" aria-label={aria} onClick={onClick}>
      {label}
    </Button>
  )
}
