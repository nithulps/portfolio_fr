const axios = require('axios');

// Test blog post edit functionality
async function testBlogEdit() {
  try {
    // First, let's test if we can fetch blog posts
    console.log('Testing blog post fetch...');
    const response = await axios.get('http://localhost:5000/api/blog/posts');
    console.log('✓ Blog posts fetched successfully:', response.data.posts?.length || 0, 'posts');
    
    if (response.data.posts && response.data.posts.length > 0) {
      const testPost = response.data.posts[0];
      console.log('✓ Test post found:', testPost.title);
      
      // Test update with mock token (this will fail auth but show if endpoint is reachable)
      console.log('Testing blog post update endpoint...');
      try {
        await axios.put(`http://localhost:5000/api/blog/admin/posts/${testPost._id}`, {
          title: testPost.title + ' (Updated)',
          excerpt: testPost.excerpt,
          content: testPost.content,
          category: testPost.category,
          tags: testPost.tags,
          published: testPost.published
        }, {
          headers: { Authorization: 'Bearer test-token' }
        });
      } catch (error) {
        if (error.response?.status === 401) {
          console.log('✓ Update endpoint reachable (auth required as expected)');
        } else {
          console.log('✗ Update endpoint error:', error.message);
        }
      }
    }
    
  } catch (error) {
    console.log('✗ Error:', error.message);
    if (error.code === 'ECONNREFUSED') {
      console.log('Server is not running on port 5000');
    }
  }
}

testBlogEdit();
