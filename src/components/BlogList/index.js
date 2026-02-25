// Write your JS code here
import {Component} from 'react'
import './index.css'
import BlogItem from '../BlogItem'

class BlogList extends Component {
  render() {
    const {blogsList} = this.props
    return (
      <ul className="blog-list">
        {blogsList.map(eachBlog => (
          <BlogItem blogDetails={eachBlog} key={eachBlog.id} />
        ))}
      </ul>
    )
  }
}

export default BlogList
