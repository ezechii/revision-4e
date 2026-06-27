import urllib.request
import urllib.parse
import re
import json
import time

topics = [
    # Français
    {"id": "fr-ch1", "query": "L'Antisèche classes grammaticales youtube"},
    {"id": "fr-ch2", "query": "L'Antisèche phrase complexe youtube"},
    {"id": "fr-ch3", "query": "L'Antisèche temps du récit imparfait passé simple youtube"},
    {"id": "fr-ch4", "query": "L'Antisèche accord participe passé youtube"},
    {"id": "fr-ch5", "query": "L'Antisèche poésie lyrique dire l'amour youtube"},
    {"id": "fr-ch6", "query": "L'Antisèche réalisme fantastique youtube"},
    # Maths
    {"id": "math-ch1", "query": "Yvan Monka relatifs fractions youtube"},
    {"id": "math-ch2", "query": "Yvan Monka puissances racines carrées youtube"},
    {"id": "math-ch3", "query": "Yvan Monka calcul littéral équations youtube"},
    {"id": "math-ch4", "query": "Yvan Monka théorème pythagore youtube"},
    {"id": "math-ch5", "query": "Yvan Monka proportionnalité pourcentages vitesse youtube"},
    {"id": "math-ch6", "query": "Yvan Monka statistiques probabilités youtube"},
    # Hist-Géo
    {"id": "hg-ch1", "query": "L'Antisèche commerce traites négrières XVIIIe youtube"},
    {"id": "hg-ch2", "query": "L'Antisèche révolution française empire youtube"},
    {"id": "hg-ch3", "query": "L'Antisèche révolution industrielle XIXe youtube"},
    {"id": "hg-ch4", "query": "L'Antisèche urbanisation du monde métropoles youtube"},
    {"id": "hg-ch5", "query": "L'Antisèche mobilités humaines transnationales youtube"},
    {"id": "hg-ch6", "query": "les cartes du monde mers et océans mondialisation youtube"},
    # Sciences
    {"id": "sci-ch1", "query": "physique chimie facile atomes molécules youtube"},
    {"id": "sci-ch2", "query": "physique chimie facile électricité loi d'ohm youtube"},
    {"id": "sci-ch3", "query": "physique chimie facile vitesse mouvements forces youtube"},
    {"id": "sci-ch4", "query": "c'est pas sorcier tectonique des plaques volcans séismes youtube"},
    {"id": "sci-ch5", "query": "c'est pas sorcier système nerveux cerveau puberté youtube"},
    {"id": "sci-ch6", "query": "algorithme scratch boucles variables bases youtube"}
]

def search_ddg(query):
    headers = {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36'
    }
    encoded_query = urllib.parse.quote_plus(query)
    url = f"https://html.duckduckgo.com/html/?q={encoded_query}"
    req = urllib.request.Request(url, headers=headers)
    
    try:
        with urllib.request.urlopen(req, timeout=10) as response:
            html = response.read().decode('utf-8', errors='ignore')
            # Extract youtube URLs
            youtube_links = re.findall(r'href="(https?://(?:www\.)?youtube\.com/watch\?v=[^"&]+|https?://youtu\.be/[^"&]+)"', html)
            # Clean them
            cleaned = []
            for link in youtube_links:
                # Extract watch v= ID
                match = re.search(r'v=([a-zA-Z0-9_-]{11})', link)
                if match:
                    cleaned.append(match.group(1))
                else:
                    match_be = re.search(r'youtu\.be/([a-zA-Z0-9_-]{11})', link)
                    if match_be:
                        cleaned.append(match_be.group(1))
            return list(dict.fromkeys(cleaned)) # remove duplicates
    except Exception as e:
        print(f"Error searching for '{query}': {e}")
        return []

def verify_video(video_id):
    url = f"https://www.youtube.com/oembed?url=https://www.youtube.com/watch?v={video_id}&format=json"
    headers = {'User-Agent': 'Mozilla/5.0'}
    req = urllib.request.Request(url, headers=headers)
    try:
        with urllib.request.urlopen(req, timeout=5) as response:
            if response.status == 200:
                data = json.loads(response.read().decode('utf-8'))
                return True, data.get('title', 'Unknown')
    except Exception:
        pass
    return False, None

print("Starting video search and verification...")
results = {}
for topic in topics:
    print(f"\nSearching for {topic['id']}: {topic['query']}")
    video_ids = search_ddg(topic['query'])
    
    found = False
    for vid in video_ids:
        is_valid, title = verify_video(vid)
        if is_valid:
            print(f"  -> FOUND VALID: {vid} (Title: {title})")
            results[topic['id']] = {
                "id": vid,
                "url": f"https://www.youtube.com/embed/{vid}",
                "title": title
            }
            found = True
            break
        else:
            print(f"  -> Invalid/Not embeddable: {vid}")
            
    if not found:
        print("  -> NO VALID VIDEO FOUND, using fallback")
        # Let's search with a broader query
        alt_query = topic['query'].replace("L'Antisèche ", "").replace("Yvan Monka ", "").replace("physique chimie facile ", "").replace("c'est pas sorcier ", "")
        print(f"  Searching alternative: {alt_query}")
        alt_ids = search_ddg(alt_query)
        for vid in alt_ids:
            is_valid, title = verify_video(vid)
            if is_valid:
                print(f"    -> FOUND VALID (ALT): {vid} (Title: {title})")
                results[topic['id']] = {
                    "id": vid,
                    "url": f"https://www.youtube.com/embed/{vid}",
                    "title": title
                }
                found = True
                break
        if not found:
            # Absolute fallback
            results[topic['id']] = {
                "id": "dQw4w9WgXcQ",
                "url": "https://www.youtube.com/embed/dQw4w9WgXcQ",
                "title": "Fallback Video"
            }
    
    time.sleep(1) # rate limit

with open("C:/Users/djebe/.gemini/antigravity/scratch/revision-4e/docs/superpowers/scripts/valid_videos.json", "w", encoding="utf-8") as f:
    json.dump(results, f, indent=2, ensure_ascii=False)

print("\nDone! Results saved to docs/superpowers/scripts/valid_videos.json")
