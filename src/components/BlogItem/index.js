// Write your JS code here
import {Component} from 'react'
import './index.css'

class BlogItem extends Component {
  render() {
    const {blogDetails} = this.props
    const {title, description, publishedDate} = blogDetails
    return (
      <li className="blog-item">
        <div className="text-content">
          <h1>{title}</h1>
          <p>{description}</p>
        </div>
        <p>{publishedDate}</p>
      </li>
    )
  }
}

export default BlogItem
