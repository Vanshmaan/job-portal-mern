import React, { useEffect, useState, useContext } from 'react'
import { useParams } from 'react-router-dom'
import { AppContext } from '../context/AppContext'
import Navbar from '../components/Navbar'
import Loading from '../components/Loading'
import { assets } from '../assets/assets'
import moment from 'moment'
import kconvert from 'k-convert'
import JobCard from '../components/JobCard'
import Footer from '../components/Footer'

const ApplyJob = () => {
  const { id } = useParams()

  const { jobs } = useContext(AppContext)
  const [jobData, setJobData] = useState(null)
  const [loading, setLoading] = useState(true)

  const fetchJob = () => {
    setLoading(true)
    const data = jobs.find(job => job._id === id)

    setTimeout(() => {
      setJobData(data)
      setLoading(false)
    }, 800)
  }

  useEffect(() => {
    if (jobs.length > 0) fetchJob()
  }, [id, jobs])

  if (loading) return <Loading />

  return (
    <>
      <Navbar />

      <div className="min-h-screen container mx-auto px-4 2xl:px-20 py-10">
        <div className="bg-white text-black rounded-lg w-full">

          <div className="flex justify-center md:justify-between flex-wrap gap-8 px-14 py-20 mb-6 bg-sky-50 border border-sky-400 rounded-xl">
            <div className="flex flex-col md:flex-row items-center">
              <img
                className="h-24 bg-white rounded-lg p-4 mr-4 max-md:mb-4 border"
                src={assets.company_icon}
                alt=""
              />
              <div className="text-center md:text-left text-neutral-700">
                <h1 className="text-2xl sm:text-4xl font-medium">
                  {jobData.title}
                </h1>

                <div className="flex flex-row flex-wrap max-md:justify-center gap-6 gap-y-2 items-center mt-2 text-gray-600 text-sm">
                  <span className="flex gap-2 items-center">
                    <img src={assets.suitcase_icon} alt="" />
                    {jobData.companyId?.name}
                  </span>

                  <span className="flex gap-2 items-center">
                    <img src={assets.location_icon} alt="" />
                    {jobData.location}
                  </span>

                  <span className="flex gap-2 items-center">
                    <img src={assets.person_icon} alt="" />
                    {jobData.level}
                  </span>

                  <span className="flex gap-2 items-center">
                    <img src={assets.money_icon} alt="" />
                    CTC: {kconvert.convertTo(jobData.salary)}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex flex-col justify-center text-end text-sm max-md:mx-auto max-md:text-center">
              <button className="bg-blue-600 text-white px-6 py-2 rounded-md">
                Apply now
              </button>
              <p className="text-sm text-gray-500 mt-2">
                Posted {moment(jobData.date).fromNow()}
              </p>
            </div>
          </div>

          <div className="flex flex-col lg:flex-row justify-between items-start gap-10">
            <div className="w-full lg:w-2/3">
              <h2 className="font-bold text-2xl mb-4">Job description</h2>
              <div
                className="rich-text"
                dangerouslySetInnerHTML={{ __html: jobData.description }}
              ></div>
              <button className="mt-10 bg-blue-600 text-white px-6 py-2 rounded-md">
                Apply Now
              </button>
            </div>

            {/* Right Section: More Jobs */}
            <div className="w-full lg:w-1/3 mt-8 lg:mt-0 lg:ml-3 space-y-5">
              <h2 className="font-semibold text-xl mb-4">
                More Jobs from {jobData.companyId?.name}
              </h2>
              <div className="space-y-4">
                {jobs
                  .filter(
                    job =>
                      job._id !== jobData._id &&
                      job.companyId?._id === jobData.companyId._id
                  )
                  .slice(0, 4)
                  .map((job, index) => (
                    <JobCard key={index} job={job} />
                  ))}
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  )
}

export default ApplyJob


