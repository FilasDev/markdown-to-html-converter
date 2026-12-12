const markdown=document.getElementById('markdown-input')
const html=document.getElementById('html-output')
const preview=document.getElementById('preview')


function convertMarkdown(){
    let text=markdown.value
    text=text.replaceAll(/^\s*(#{1,6}) (.*)$/gm, (match, hash, content) => {
        return `<h${hash.length}>${content}</h${hash.length}>`
        }
    )
    text=text.replaceAll(/\*\*(.*?)\*\*|__(.*?)__/g,'<strong>$1$2</strong>')
    text=text.replaceAll(/\*(.*?)\*|_(.*?)_/g,'<em>$1$2</em>')
    text=text.replaceAll(/!\[(.*?)\]\((.*?)\)/g,'<img alt="$1" src="$2">')
    text=text.replaceAll(/(?<!\!)\[(.*)\]\((.*)\)/g,'<a href="$2">$1</a>')
    text=text.replaceAll(/^\s*> (.*)$/gm,'<blockquote>$1</blockquote>')
    return text
}
markdown.addEventListener('input',()=>{
    html.textContent=convertMarkdown()
    preview.innerHTML=html.textContent
})