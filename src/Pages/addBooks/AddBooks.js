'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import {
    Box,
    TextField,
    Typography,
    Button,
    Paper,
    Select,
    MenuItem,
    FormControl,
    InputLabel
} from '@mui/material';
import { httpPost } from '@/Axios/Axios';

export default function AddBookPage() {
    const router = useRouter();

    const [book, setBook] = useState({
        title: '',
        author: '',
        tags: '',
        status: 'want to read'
    });

    const handleChange = (e) => {
        setBook({
            ...book,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!book.title || !book.author) {
            alert('Please fill required fields');
            return;
        }

        try {
            const response = await httpPost('/books', {
                title: book.title,
                author: book.author,
                tags: book.tags
                    ? book.tags.split(',').map(tag => tag.trim())
                    : [],
                status: book.status
            });

            console.log('Book created:', response);

            router.push('/books'); // navigate after success

        } catch (error) {
            alert(
                error.response?.data?.message ||
                error.message ||
                'Failed to add book'
            );
        }
    };

    return (
        <Box sx={{ p: 4, display: 'flex', justifyContent: 'center' }}>
            <Paper sx={{ p: 4, width: 400 }}>
                <Typography variant="h5" gutterBottom>
                    Add New Book
                </Typography>

                <form onSubmit={handleSubmit}>
                    <TextField
                        label="Title"
                        name="title"
                        fullWidth
                        margin="normal"
                        value={book.title}
                        onChange={handleChange}
                    />

                    <TextField
                        label="Author"
                        name="author"
                        fullWidth
                        margin="normal"
                        value={book.author}
                        onChange={handleChange}
                    />

                    <TextField
                        label="Tags (comma separated)"
                        name="tags"
                        fullWidth
                        margin="normal"
                        value={book.tags}
                        onChange={handleChange}
                    />

                    <FormControl fullWidth margin="normal">
                        <InputLabel>Status</InputLabel>
                        <Select
                            name="status"
                            value={book.status}
                            label="Status"
                            onChange={handleChange}
                        >
                            <MenuItem value="want to read">
                                Want to Read
                            </MenuItem>

                            <MenuItem value="reading">
                                Reading
                            </MenuItem>

                            <MenuItem value="completed">
                                Completed
                            </MenuItem>
                        </Select>
                    </FormControl>

                    <Box sx={{ mt: 2, display: 'flex', justifyContent: 'space-between' }}>
                        <Button
                            variant="outlined"
                            onClick={() => router.push('/books')}
                        >
                            Cancel
                        </Button>

                        <Button
                            type="submit"
                            variant="contained"
                        >
                            Save
                        </Button>
                    </Box>
                </form>
            </Paper>
        </Box>
    );
}