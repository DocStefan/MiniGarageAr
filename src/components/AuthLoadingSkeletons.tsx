import NavBar from './NavBar'
import Footer from './Footer'
import "../styles/AuthLoadingSkeletons.css"

function AuthLoadingSkeletons() {

  return (

    <>

    <NavBar />

        <div className="MainAuthLoadingSkeleton"> 

        <div className="SkeletonLoadingTittle">

          <div className="SkeletonLoadingTittleSpan"></div>

        </div>


          <div className="PostContainerAuthLoadingSkeleton">

            {Array.from({length: 8}, () => undefined).map((data) => {
              
              return (

              <div className="SkeletonLoadingShowcasePostBox">

                <div className="SkeletonLoadingPic"></div>

                <div className="SkeletonLoadingName"></div>

                <div className="SkeletonLoadingBrand"></div>

                <div className="SkeletonLoadingPrice"></div>

              </div>

              )
            
            })}

          </div>

        </div>


    <Footer />

    </>

  )

}

export default AuthLoadingSkeletons