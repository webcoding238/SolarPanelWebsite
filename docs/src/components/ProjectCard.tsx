import {
    Pie,
    PieChart,
    Line,
    LineChart,
    ScatterChart,
    Scatter,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    LabelList,
    ZAxis,
    Radar,
    RadarChart,
    PolarGrid,
    Legend,
    PolarAngleAxis,
    PolarRadiusAxis,
    ResponsiveContainer,
    ComposedChart,
    Area,
    Bar
} from 'recharts'
import ProjectTagImage from '../assets/ProjectTagIcon.svg'
import {
    data,
    data01,
    data02,
    dataScatter,
    dataRadar,
    dataResponsive
} from '../pages/Project/CardData.ts'
import './ProjectCardStyles.scss'
import '../components/themes/SharedStyles.scss'

interface ProjectCardType {
    title: string;
    summary: string;
    chartType: string;
    isAnimationActive: boolean;
    defaultIndex: any
}

const ProjectCard: React.FC<ProjectCardType> = ({
    title,
    summary,
    chartType,
    isAnimationActive,
    defaultIndex
    }) => {

  return (
    <>
        <div className={"project-card-wrapper"}>
            <div className={"card-title-icon"}>
            <img
                src={ProjectTagImage}
                alt='Cartoon outline of schedule calendar'
                width='100' height='60'
                />
            </div>
            <div className={"card-title"}>
            <h2>{title}</h2>
            </div>
            <div className={"card-summary overflow-wrap-anywhere"}>
            <p>{summary}</p>
            </div>
            <div className={"card-data"}>
                {chartType === 'pie' && (
                    <PieChart className={"chart-styles"} responsive>
                        <Pie
                            data={data01}
                            dataKey="value"
                            cx="50%"
                            cy="50%"
                            outerRadius="50%"
                            fill="#8884d8"
                            isAnimationActive={isAnimationActive}
                        />
                        <Pie
                            data={data02}
                            dataKey="value"
                            cx="50%"
                            cy="50%"
                            innerRadius="60%"
                            outerRadius="80%"
                            fill="#82ca9d"
                            label
                            isAnimationActive={isAnimationActive}
                        />
                        <Tooltip defaultIndex={defaultIndex} />
                    </PieChart>
                )}
                {chartType === 'line' && (
                    <LineChart
                        className={"chart-styles"}
                        responsive
                        data={data}
                        >
                        <Line type="monotone" dataKey="pv" stroke="#8884d8" strokeWidth={2} />
                        <Tooltip defaultIndex={defaultIndex} />
                    </LineChart>
                )}
                {chartType === 'scatter' && (
                    <ScatterChart
                        className={"chart-styles"}
                        responsive
                        margin={{
                        top: 20,
                        right: 0,
                        bottom: 0,
                        left: 0,
                        }}
                    >
                        <CartesianGrid />
                        <XAxis type="number" dataKey="x" name="stature" unit="cm" />
                        <YAxis type="number" dataKey="y" name="weight" unit="kg" width="auto" />
                        <Tooltip cursor={{ strokeDasharray: '3 3' }} defaultIndex={defaultIndex} />
                        <Scatter name="A school" data={dataScatter} fill="#8884d8" activeShape={{ fill: 'green' }}>
                        <LabelList dataKey="x" fill="black" />
                        </Scatter>
                        <ZAxis range={[900, 4000]} dataKey="z" />
                    </ScatterChart>
                )}
                {chartType === 'radar' && (
                    <RadarChart
                        className={"chart-styles"}
                        responsive
                        outerRadius="80%"
                        data={dataRadar}
                        >
                        <PolarGrid />
                        <PolarAngleAxis dataKey="subject" />
                        <PolarRadiusAxis angle={30} domain={[0, 150]} />
                        <Radar name="Mike" dataKey="A" stroke="#8884d8" fill="#8884d8" fillOpacity={0.6} />
                        <Radar name="Lily" dataKey="B" stroke="#82ca9d" fill="#82ca9d" fillOpacity={0.6} />
                        <Legend />
                        <Tooltip defaultIndex={defaultIndex} />
                    </RadarChart>
                )}
                {chartType === 'composedChart' && (
                    <ResponsiveContainer>
                        <ComposedChart
                        width={500}
                        height={400}
                        data={dataResponsive}
                        margin={{
                            top: 20,
                            right: 20,
                            bottom: 20,
                            left: 20,
                        }}
                        >
                        <CartesianGrid stroke="#f5f5f5" />
                        <XAxis dataKey="name" scale="band" />
                        <YAxis />
                        <Tooltip />
                        <Legend />
                        <Area type="monotone" dataKey="amt" fill="#8884d8" stroke="#8884d8" />
                        <Bar dataKey="pv" barSize={20} fill="#413ea0" />
                        <Line type="monotone" dataKey="uv" stroke="#ff7300" />
                        </ComposedChart>
                    </ResponsiveContainer>
                )}
            </div>
        </div>
    </>
  )
}

export default ProjectCard