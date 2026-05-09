import sys; import os; 
for root, dirs, files in os.walk(r'd:\internship\server'):
    level = root.replace(r'd:\internship\server', '').count(os.sep)
    indent = ' ' * 2 * level
    print(f'{indent}{os.path.basename(root)}/')
    if level < 3:
        subindent = ' ' * 2 * (level + 1)
        for file in files:
            if file.endswith('.js'):
                print(f'{subindent}{file}')
