import csv
import sqlite3

# Define the CSV file path and SQLite database path
csv_file_path = 'Final.csv'  # Replace with your CSV file path
sqlite_db_path = 'db34.sqlite3'  # Replace with your SQLite database path

# Maximum number of rows to insert
max_rows_to_insert = 1010  # Set your desired maximum number of rows here

# Connect to the SQLite database (it will create the database if it doesn't exist)
conn = sqlite3.connect(sqlite_db_path)
cursor = conn.cursor()


# Read the CSV file and insert data into the SQLite table
with open(csv_file_path, mode='r', newline='', encoding='utf-8') as csvfile:
    csv_reader = csv.DictReader(csvfile)
    
    row_count = 0  # Initialize a counter for rows inserted
    for row in csv_reader:
        if row_count >= max_rows_to_insert:
            break  # Stop inserting if the maximum number of rows is reached
        # Insert data into the SQLite table
        cursor.execute('''
        INSERT INTO restful_clients (entity, code, year,cell_subs, internet_users) VALUES (?, ?, ?, ?, ?)
        ''', (row['Entity'], row['Code'], row['Year'], row['Cellular Subscription'], row['Internet Users(%)']))
        
        row_count += 1  # Increment the counter

# Commit the changes and close the connection
conn.commit()
conn.close()

print(f"Inserted {row_count} rows into the database.")