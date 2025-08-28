import { Component } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'

import NxtWatchContext from './context/NxtWatchContext'
import Login from './components/Login'
import Home from './components/Home'
import Trending from './components/Trending'
import Gaming from './components/Gaming'
import SavedVideos from './components/SavedVideos'
import Video from './components/Video'
import NotFound from './components/NotFound'
import ProtectedRoute from './components/ProtectedRoute'
import './App.css'

class App extends Component {
  state = {
    isLightTheme: true,
    showAdBanner: true,
    savedVideosList: [],
    likedVideosList: [],
    dislikedVideosList: [],
  }

  removeAdBanner = () => {
    this.setState({ showAdBanner: false })
  }

  changeTheme = () => {
    this.setState(prevState => ({
      isLightTheme: !prevState.isLightTheme,
    }))
  }

  getVideoIndex = (video, list) => {
    return list.findIndex(eachItem => eachItem.id === video.id)
  }

  toggleSaveVideo = video => {
    this.setState(prevState => {
      const isSaved = prevState.savedVideosList.some(each => each.id === video.id)
      return {
        savedVideosList: isSaved
          ? prevState.savedVideosList.filter(each => each.id !== video.id)
          : [...prevState.savedVideosList, video],
      }
    })
  }

  isVideoSaved = video => {
    return this.state.savedVideosList.some(each => each.id === video.id)
  }

  isVideoLiked = video => {
    return this.state.likedVideosList.some(each => each.id === video.id)
  }

  isVideoDisliked = video => {
    return this.state.dislikedVideosList.some(each => each.id === video.id)
  }

  addVideoReaction = (video, reaction) => {
    this.setState(prevState => {
      let { likedVideosList, dislikedVideosList } = prevState

      if (reaction === 'LIKE') {
        return {
          likedVideosList: this.isVideoLiked(video)
            ? likedVideosList
            : [...likedVideosList.filter(each => each.id !== video.id), video],
          dislikedVideosList: dislikedVideosList.filter(each => each.id !== video.id),
        }
      }

      if (reaction === 'DISLIKE') {
        return {
          dislikedVideosList: this.isVideoDisliked(video)
            ? dislikedVideosList
            : [...dislikedVideosList.filter(each => each.id !== video.id), video],
          likedVideosList: likedVideosList.filter(each => each.id !== video.id),
        }
      }

      return null
    })
  }

  render() {
    const { isLightTheme, showAdBanner, savedVideosList } = this.state

    return (
      <NxtWatchContext.Provider
        value={{
          isLightTheme,
          showAdBanner,
          savedVideosList,
          changeTheme: this.changeTheme,
          removeBanner: this.removeAdBanner,
          toggleSaveVideo: this.toggleSaveVideo,
          isVideoSaved: this.isVideoSaved,
          isVideoLiked: this.isVideoLiked,
          isVideoDisliked: this.isVideoDisliked,
          addVideoReaction: this.addVideoReaction,
        }}
      >
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/" element={<ProtectedRoute><Home /></ProtectedRoute>} />
          <Route path="/trending" element={<ProtectedRoute><Trending /></ProtectedRoute>} />
          <Route path="/gaming" element={<ProtectedRoute><Gaming /></ProtectedRoute>} />
          <Route path="/saved-videos" element={<ProtectedRoute><SavedVideos /></ProtectedRoute>} />
          <Route path="/videos/:id" element={<ProtectedRoute><Video /></ProtectedRoute>} />
          <Route path="/not-found" element={<NotFound />} />
          <Route path="*" element={<Navigate to="/not-found" />} />
        </Routes>
      </NxtWatchContext.Provider>
    )
  }
}

export default App
