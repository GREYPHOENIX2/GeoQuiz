import os



# Define the directory path and file name
directory_path = r"C:\Users\greyp\project2\GeoQuiz\Questions\Resources&Sustainability"


for i in range(1,31):

        
    file_name = f"Resources&Sustainability{i}.js"
    full_path = os.path.join(directory_path, file_name) # Use os.path.join for cross-platform compatibility
    print("Current working directory:", os.getcwd())
    # Create the directory if it doesn't exist
    os.makedirs(directory_path, exist_ok=True) # exist_ok=True prevents an error if the directory exists

    # Create the file
    with open(full_path, "w") as file:
        file.write("")

    print(f"File created at: {full_path}")
