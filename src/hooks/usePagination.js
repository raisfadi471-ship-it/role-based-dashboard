import { useState, useMemo } from 'react'

export const usePagination = (data, itemsPerPage = 10) => {
  const [currentPage, setCurrentPage] = useState(1)
  const [searchQuery, setSearchQuery] = useState('')

  const filteredData = useMemo(() => {
    if (!searchQuery) return data

    return data.filter(item => {
      const searchableValues = Object.values(item)
        .filter(val => typeof val === 'string' || typeof val === 'number')
        .map(val => String(val).toLowerCase())
      
      return searchableValues.some(val => val.includes(searchQuery.toLowerCase()))
    })
  }, [data, searchQuery])

  const totalPages = Math.ceil(filteredData.length / itemsPerPage)
  const startIndex = (currentPage - 1) * itemsPerPage
  const endIndex = startIndex + itemsPerPage
  const currentData = filteredData.slice(startIndex, endIndex)

  const goToPage = (page) => {
    const pageNumber = Math.max(1, Math.min(page, totalPages))
    setCurrentPage(pageNumber)
  }

  const nextPage = () => {
    if (currentPage < totalPages) {
      setCurrentPage(currentPage + 1)
    }
  }

  const prevPage = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1)
    }
  }

  const handleSearch = (query) => {
    setSearchQuery(query)
    setCurrentPage(1)
  }

  return {
    currentData,
    currentPage,
    totalPages,
    searchQuery,
    goToPage,
    nextPage,
    prevPage,
    handleSearch,
    totalItems: filteredData.length,
    startIndex: startIndex + 1,
    endIndex: Math.min(endIndex, filteredData.length)
  }
}
