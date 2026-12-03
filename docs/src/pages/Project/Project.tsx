import useEmblaCarousel from 'embla-carousel-react'
import ProjectCard from '../../components/ProjectCard'
import { HeadingTag } from '../../components/SharedTags'
import ChevronLeft from '../../assets/svgrepo/ChevronLeft.svg'
import ChevronRight from '../../assets/svgrepo/ChevronRight.svg'
import './ProjectStyles.scss'
import '../../components/themes/SharedStyles.scss'
import { projectsHeader, projectsSummary } from './ProjectData'
import { cardOne } from './CardData'

const Project: React.FC = ({
  isAnimationActive = true,
  defaultIndex,
}: {
  isAnimationActive?: boolean;
  defaultIndex?: any;
}) => {

  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: false })
  const goToPrev = () => emblaApi?.goToPrev()
  const goToNext = () => emblaApi?.goToNext()

  return (
    <main className={"main"}>
      <HeadingTag title={projectsHeader} />
      <div className={"project-grid"}>
        <div className={"projects-summary"}>{projectsSummary}</div>
        <div className={"projects"}>
          <div className={"embla"}>
            <div className={"embla__viewport"} ref={emblaRef}>
              <div className={"embla__container"}>
                <div className={"embla__slide"}>
                  <ProjectCard
                    chartType='pie'
                    title='Estimates'
                    summary={cardOne}
                    isAnimationActive={isAnimationActive}
                    defaultIndex={defaultIndex}
                    />
                </div>
                <div className={"embla__slide"}>
                  <ProjectCard
                    chartType='line'
                    title='Marketshare'
                    summary={cardOne}
                    isAnimationActive={isAnimationActive}
                    defaultIndex={defaultIndex}
                    />
                </div>
                <div className={"embla__slide"}>
                  <ProjectCard
                    chartType='scatter'
                    title='Panel Ratios'
                    summary={cardOne}
                    isAnimationActive={isAnimationActive}
                    defaultIndex={defaultIndex}
                    />
                </div>
                <div className={"embla__slide"}>
                  <ProjectCard
                    chartType='radar'
                    title='Expansion'
                    summary={cardOne}
                    isAnimationActive={isAnimationActive}
                    defaultIndex={defaultIndex}
                    />
                </div>
                <div className={"embla__slide"}>
                  <ProjectCard
                    chartType='composedChart'
                    title='Solar Costs'
                    summary={cardOne}
                    isAnimationActive={isAnimationActive}
                    defaultIndex={defaultIndex}
                    />
                </div>
              </div>
            </div>
            <div className={"button-position"}>
              <button className="embla__prev" onClick={goToPrev}>
                <img
                  className={"cursor-pointer main-menu-background-color"}
                  src={ChevronLeft}
                  alt="Previous slide arrow button" width='40' height='40'
                  />
              </button>
              <button className="embla__next" onClick={goToNext}>
                <img
                  className={"cursor-pointer main-menu-background-color"}
                  src={ChevronRight}
                  alt="Previous slide arrow button" width='40' height='40'
                  />
              </button>
            </div>
            <br/>
          </div>
        </div>
      </div>
    </main>
  )
}

export default Project