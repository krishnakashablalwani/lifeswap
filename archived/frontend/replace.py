import os
import re

dir_path = r'd:\LifeSwap\frontend\src'

for root, dirs, files in os.walk(dir_path):
    for filename in files:
        if filename.endswith('.jsx') or filename.endswith('.css'):
            file_path = os.path.join(root, filename)
            with open(file_path, 'r', encoding='utf-8') as f:
                content = f.read()
            
            new_content = content.replace('accent-purple', 'accent-primary')
            new_content = new_content.replace('accent-pink', 'accent-secondary')
            new_content = new_content.replace('accent-blue', 'accent-tertiary')
            
            if new_content != content:
                print(f'Replaced in {file_path}')
                with open(file_path, 'w', encoding='utf-8') as f:
                    f.write(new_content)
