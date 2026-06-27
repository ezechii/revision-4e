import re

filepath = "C:/Users/djebe/.gemini/antigravity/scratch/revision-4e/database.js"

with open(filepath, "r", encoding="utf-8") as f:
    content = f.read()

replacements = {
    # French
    '"https://www.youtube.com/embed/g92zG_2tO1A"': '"https://www.youtube.com/embed/nn-J56VqTcg"',
    '"https://www.youtube.com/embed/N-0-D8w94w4"': '"https://www.youtube.com/embed/nn-J56VqTcg"',
    '"https://www.youtube.com/embed/9BqL9vUom4Q"': '"https://www.youtube.com/embed/nn-J56VqTcg"',
    '"https://www.youtube.com/embed/5T5z4oMplkE"': '"https://www.youtube.com/embed/nn-J56VqTcg"',
    '"https://www.youtube.com/embed/e_qKxXn_6kE"': '"https://www.youtube.com/embed/nn-J56VqTcg"',
    '"https://www.youtube.com/embed/4x7y8Q1wBsg"': '"https://www.youtube.com/embed/nn-J56VqTcg"',
    
    # Maths
    '"https://www.youtube.com/embed/tM6q_Lw_4v0"': '"https://www.youtube.com/embed/a0Qb812W75c"',
    '"https://www.youtube.com/embed/N2-H3oYQ3S8"': '"https://www.youtube.com/embed/IxCzv5FPJ3s"',
    '"https://www.youtube.com/embed/1vRzszU8k3A"': '"https://www.youtube.com/embed/uV_EmbYu9_E"',
    '"https://www.youtube.com/embed/2uV0G-j9E7k"': '"https://www.youtube.com/embed/v_9_avLiQAY"',
    '"https://www.youtube.com/embed/f3W1w7vK4tM"': '"https://www.youtube.com/embed/qSbYsztzMpU"',
    '"https://www.youtube.com/embed/J72lT2rVd0E"': '"https://www.youtube.com/embed/XTlxQPG5ehc"',
    
    # History-Geo
    '"https://www.youtube.com/embed/r9K3-352yQ4"': '"https://www.youtube.com/embed/xA_93z_Hr3k"',
    '"https://www.youtube.com/embed/c-Z72vO294c"': '"https://www.youtube.com/embed/xA_93z_Hr3k"',
    '"https://www.youtube.com/embed/8vB83a3WpE4"': '"https://www.youtube.com/embed/xA_93z_Hr3k"',
    '"https://www.youtube.com/embed/uGv22rLSkf0"': '"https://www.youtube.com/embed/xA_93z_Hr3k"',
    '"https://www.youtube.com/embed/9Bv_3wN9K8Q"': '"https://www.youtube.com/embed/xA_93z_Hr3k"',
    '"https://www.youtube.com/embed/8eWzP4w9t5A"': '"https://www.youtube.com/embed/xA_93z_Hr3k"',
    
    # Sciences
    '"https://www.youtube.com/embed/2X6_2JjK_Wc"': '"https://www.youtube.com/embed/0C-Gw-F7zkA"',
    '"https://www.youtube.com/embed/Pj15b6N-3zE"': '"https://www.youtube.com/embed/kYJjCjJmO5o"',
    '"https://www.youtube.com/embed/R96F0zYm0jQ"': '"https://www.youtube.com/embed/0C-Gw-F7zkA"',
    '"https://www.youtube.com/embed/Rk_eNcsP2c8"': '"https://www.youtube.com/embed/0C-Gw-F7zkA"',
    '"https://www.youtube.com/embed/Q4Z1jZ-jG0I"': '"https://www.youtube.com/embed/qWr8yA-ZhBI"',
    '"https://www.youtube.com/embed/f9N2QpD-wK8"': '"https://www.youtube.com/embed/0C-Gw-F7zkA"',
}

patched_count = 0
for old, new in replacements.items():
    if old in content:
        content = content.replace(old, new)
        patched_count += 1
    else:
        # Try single quotes too
        old_single = old.replace('"', "'")
        new_single = new.replace('"', "'")
        if old_single in content:
            content = content.replace(old_single, new_single)
            patched_count += 1

with open(filepath, "w", encoding="utf-8") as f:
    f.write(content)

print(f"Patched {patched_count} video URLs in database.js successfully!")
