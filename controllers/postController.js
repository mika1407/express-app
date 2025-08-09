let posts = [
  { id: 1, title: 'Post One', body: 'This is post one' },
  { id: 2, title: 'Post Two', body: 'This is post two' },
  { id: 3, title: 'Post Three', body: 'This is post three' }
];

// @desc Get all posts
// @route GET /api/posts
export const getPosts = (req, res, next) => {
  const limit = parseInt(req.query.limit);

  if (!isNaN(limit) && limit > 0) {
     return res.status(200).json(posts.slice(0, limit));
  } 
     res.status(200).json(posts);
}

// @desc    Get single posts
// @route   GET /api/posts/:id
export const getPost = (req, res, next) => {
  const id = parseInt(req.params.id);
  const post = posts.find(p => p.id === id);

  if (!post) {
    const error = new Error(`Post not found with id: ${id}`);
    error.status = 404;
    return next(error);
  } 
    res.status(200).json(post);
}

// @desc    Create new posts
// @route   Post /api/posts

export const createPost = (req, res, next) => {
    const newPost = {
      id: posts.length + 1,
      title: req.body.title,
      body: req.body.body
    };

    if (!newPost.title || !newPost.body) {
        const error = new Error(`Please incude a title or body`);
        error.status = 400;
        return next(error);
    }

    posts.push(newPost);
    res.status(201).json(newPost);
  };

// @desc    Update posts
// @route   PUT /api/posts/:id
export const updatePost = (req, res, next) => {
  const id = parseInt(req.params.id);
  const post = posts.find((post) => post.id === id);  

    if (!post) { 
        const error = new Error(`Post not found with id: ${id}`);
        error.status = 404;
        return next(error);
        }   

    post.title = req.body.title || post.title;
    post.body = req.body.body || post.body;
    res.status(200).json(post);
};

// @desc    Delete posts
// @route   DELETE /api/posts/:id
export const deletePost = (req, res, next) => {
  const id = parseInt(req.params.id);
  const post = posts.find((post) => post.id === id);  

    if (!post) { 
        const error = new Error(`Post not found with id: ${id}`);
        error.status = 404;
        return next(error);
        }   

    posts = posts.filter((post) => post.id !== id);
    res.status(200).json({ message: `Post with id ${id} deleted successfully` });
};


